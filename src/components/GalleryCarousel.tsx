'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import MilitaryImage from './MilitaryImage'
import { images } from '@/data/images'

const items = images.gallery
const N = items.length // 5

// ─── Layout constants ─────────────────────────────────────────────────────────
const DESKTOP_CARD_FRAC = 0.58   // card width as % of container (desktop)
const MOBILE_CARD_FRAC  = 0.74   // card width as % of container (mobile)
const DESKTOP_STEP_FRAC = 0.57   // center-to-center step as % of container (desktop)
const MOBILE_STEP_FRAC  = 0.52   // same for mobile
const CARD_ASPECT       = 3 / 4  // card height = cardWidth * CARD_ASPECT
const SIDE_SCALE        = 0.76   // scale for ±1 images
const SIDE_OPACITY      = 0.55   // opacity for ±1 images
const FAR_OPACITY       = 0      // opacity for ±2 (hidden)

// ─── Physics constants ────────────────────────────────────────────────────────
const FLICK_VEL  = 0.3   // px/ms — minimum velocity to trigger a flick
const DRAG_FRAC  = 0.18  // fraction of step distance required to advance without flick

// ─── Spring transition (used when settling after drag/swipe) ─────────────────
const SPRING = { type: 'spring' as const, stiffness: 280, damping: 32, mass: 0.85 }
// During drag: instant follow
const INSTANT = { duration: 0 }

// ─── Helpers ──────────────────────────────────────────────────────────────────
function wrappedOffset(idx: number, active: number): number {
  let off = ((idx - active) % N + N) % N
  if (off > Math.floor(N / 2)) off -= N
  return off
}

function cardProps(off: number) {
  const abs = Math.abs(off)
  return {
    scale:   abs === 0 ? 1 : abs === 1 ? SIDE_SCALE : 0.58,
    opacity: abs === 0 ? 1 : abs === 1 ? SIDE_OPACITY : FAR_OPACITY,
    zIndex:  abs === 0 ? 10 : abs === 1 ? 5 : 1,
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function GalleryCarousel() {
  const [active, setActive]         = useState(0)
  const [dragOffset, setDragOffset] = useState(0)   // live pixel offset while dragging
  const [isDragging, setIsDragging] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const [cw, setCw]  = useState(960)

  // Drag tracking refs
  const dragStartX  = useRef<number | null>(null)
  const lastX       = useRef<number>(0)
  const lastTime    = useRef<number>(0)
  const velocity    = useRef<number>(0)           // px/ms, positive = rightward
  const isHoriz     = useRef<boolean | null>(null) // null = undecided, true/false = locked
  const dragStartY  = useRef<number>(0)
  const mouseDown   = useRef(false)

  // Measure container width
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => setCw(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const isMobile  = cw < 768
  const cardFrac  = isMobile ? MOBILE_CARD_FRAC  : DESKTOP_CARD_FRAC
  const stepFrac  = isMobile ? MOBILE_STEP_FRAC  : DESKTOP_STEP_FRAC
  const cardWidth = cw * cardFrac
  const cardHeight= cardWidth * CARD_ASPECT
  const step      = cw * stepFrac

  // x position for a card at given wrapped offset + live drag
  const getX = (off: number, drag = 0) => -cardWidth / 2 + off * step + drag

  const goTo = useCallback((idx: number) => setActive((idx + N) % N), [])
  const prev = useCallback(() => goTo(active - 1), [active, goTo])
  const next = useCallback(() => goTo(active + 1), [active, goTo])

  // Decide how many slides to advance after a drag ends
  const settle = useCallback((totalDx: number, vel: number) => {
    // Positive dx = dragged right = going to previous image
    const flickLeft  = vel < -FLICK_VEL   // fast leftward → next
    const flickRight = vel >  FLICK_VEL   // fast rightward → prev
    if (flickLeft)  return goTo(active + 1)
    if (flickRight) return goTo(active - 1)
    // No flick — advance if dragged past DRAG_FRAC of step
    if (totalDx < -(step * DRAG_FRAC)) return goTo(active + 1)
    if (totalDx >  (step * DRAG_FRAC)) return goTo(active - 1)
    // Snap back to current
    goTo(active)
  }, [active, goTo, step])

  // ── Touch events (non-passive so we can preventDefault horizontally) ─────────
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const onTouchStart = (e: TouchEvent) => {
      dragStartX.current  = e.touches[0].clientX
      dragStartY.current  = e.touches[0].clientY
      lastX.current       = e.touches[0].clientX
      lastTime.current    = e.timeStamp
      velocity.current    = 0
      isHoriz.current     = null
      setIsDragging(false)
    }

    const onTouchMove = (e: TouchEvent) => {
      if (dragStartX.current === null) return
      const dx = e.touches[0].clientX - dragStartX.current
      const dy = e.touches[0].clientY - dragStartY.current

      // Direction lock
      if (isHoriz.current === null) {
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return  // not moved enough yet
        isHoriz.current = Math.abs(dx) >= Math.abs(dy)
      }
      if (!isHoriz.current) return  // vertical scroll — let it pass

      e.preventDefault()

      // Velocity
      const now = e.timeStamp
      const dt  = now - lastTime.current
      if (dt > 0) velocity.current = (e.touches[0].clientX - lastX.current) / dt
      lastX.current  = e.touches[0].clientX
      lastTime.current = now

      setIsDragging(true)
      setDragOffset(dx)
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (dragStartX.current === null) return
      const totalDx = e.changedTouches[0].clientX - dragStartX.current
      const vel     = velocity.current

      setDragOffset(0)
      setIsDragging(false)
      dragStartX.current = null
      isHoriz.current    = null

      if (Math.abs(totalDx) < 4 && Math.abs(vel) < FLICK_VEL) return  // tap — no action
      settle(totalDx, vel)
    }

    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove',  onTouchMove,  { passive: false })
    el.addEventListener('touchend',   onTouchEnd,   { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove',  onTouchMove)
      el.removeEventListener('touchend',   onTouchEnd)
    }
  }, [settle])

  // ── Mouse drag ───────────────────────────────────────────────────────────────
  const onMouseDown = (e: React.MouseEvent) => {
    mouseDown.current  = true
    dragStartX.current = e.clientX
    lastX.current      = e.clientX
    lastTime.current   = e.timeStamp
    velocity.current   = 0
    setIsDragging(false)
  }

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!mouseDown.current || dragStartX.current === null) return
      const dx  = e.clientX - dragStartX.current
      const now = e.timeStamp
      const dt  = now - lastTime.current
      if (dt > 0) velocity.current = (e.clientX - lastX.current) / dt
      lastX.current    = e.clientX
      lastTime.current = now
      setIsDragging(true)
      setDragOffset(dx)
    }

    const onMouseUp = (e: MouseEvent) => {
      if (!mouseDown.current || dragStartX.current === null) return
      const totalDx = e.clientX - dragStartX.current
      const vel     = velocity.current
      mouseDown.current  = false
      setDragOffset(0)
      setIsDragging(false)
      dragStartX.current = null
      if (Math.abs(totalDx) < 5) return  // treat as click
      settle(totalDx, vel)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup',   onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup',   onMouseUp)
    }
  }, [settle])

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  return (
    <div className="w-full select-none">

      {/* ── Carousel viewport ───────────────────────────────── */}
      <div className="relative w-full">
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden"
          style={{ height: cardHeight, cursor: isDragging ? 'grabbing' : 'grab' }}
          onMouseDown={onMouseDown}
        >
          {items.map((item, i) => {
            const off = wrappedOffset(i, active)
            const { scale, opacity, zIndex } = cardProps(off)
            const x   = getX(off, isDragging ? dragOffset : 0)

            return (
              <motion.div
                key={item.id}
                animate={{ x, scale, opacity, zIndex }}
                transition={isDragging ? INSTANT : SPRING}
                style={{
                  position:        'absolute',
                  top:             0,
                  left:            '50%',
                  width:           cardWidth,
                  height:          cardHeight,
                  willChange:      'transform, opacity',
                  transformOrigin: 'center center',
                  cursor:          isDragging ? 'grabbing' : off !== 0 ? 'pointer' : 'grab',
                }}
                onClick={() => { if (!isDragging && off !== 0) goTo(i) }}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <MilitaryImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    objectFit="cover"
                    objectPosition={item.objectPosition}
                    className="object-cover"
                    placeholderLabel={item.title}
                    priority={off === 0}
                    quality={90}
                  />

                  {/* Dark dim on side images */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{ backgroundColor: 'rgba(0,0,0,0.50)', opacity: off === 0 ? 0 : 1 }}
                  />

                  {/* Bottom vignette on active */}
                  {off === 0 && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                  )}
                </div>
              </motion.div>
            )
          })}

          {/* Desktop arrow buttons — faded/subtle */}
          <button
            onClick={prev}
            aria-label="Previous image"
            className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center border border-white/12 bg-black/25 text-white/35 hover:text-white/75 hover:bg-black/55 hover:border-white/25 transition-all duration-300"
          >
            ←
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center border border-white/12 bg-black/25 text-white/35 hover:text-white/75 hover:bg-black/55 hover:border-white/25 transition-all duration-300"
          >
            →
          </button>
        </div>
      </div>

      {/* ── Mobile prev/next buttons ────────────────────────── */}
      <div className="flex md:hidden items-center gap-4 mt-5 px-6">
        <button
          onClick={prev}
          className="flex-1 border border-white/15 text-white/45 py-3 text-xs tracking-[0.2em] uppercase hover:border-white/35 hover:text-white/75 transition-all duration-200"
        >
          ← Prev
        </button>
        <button
          onClick={next}
          className="flex-1 border border-white/15 text-white/45 py-3 text-xs tracking-[0.2em] uppercase hover:border-white/35 hover:text-white/75 transition-all duration-200"
        >
          Next →
        </button>
      </div>

      {/* ── Centered title + description (no counter) ───────── */}
      <div className="max-w-2xl mx-auto px-6 mt-8 sm:mt-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="font-serif text-2xl lg:text-3xl text-white mb-5 leading-snug">
              {items[active].title}
            </h2>
            <p className="text-white leading-relaxed text-sm lg:text-base">
              {items[active].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Journey CTA ─────────────────────────────────────── */}
      <div className="flex justify-center mt-8 sm:mt-10 pb-4 px-6 sm:px-0">
        <Link
          href="/journey"
          className="inline-flex items-center gap-3 border border-white/25 text-white hover:border-white/50 transition-all duration-300 px-6 sm:px-9 py-3 text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase font-medium w-full sm:w-auto justify-center"
        >
          Read Jake&apos;s Journey
          <span className="text-sm leading-none">→</span>
        </Link>
      </div>
    </div>
  )
}
