'use client'

import { motion } from 'framer-motion'
import MilitaryImage from '@/components/MilitaryImage'
import { images } from '@/data/images'

export default function JourneyPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#3a4a2c' }}>


      {/* ── Page heading ─────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-14">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-white text-xs tracking-[0.45em] uppercase font-mono mb-3"
        >
          A Life in Full
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight"
        >
          The Journey
          <br />
          <span className="italic text-white text-3xl sm:text-4xl lg:text-5xl">of Jake</span>
        </motion.h1>
      </div>

      {/* ── Main composed section ─────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-16 pb-16 sm:pb-28 lg:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="relative"
        >

          {/* ── Base layer — dark, wider than content, behind both boxes ── */}
          <div
            style={{
              position: 'absolute',
              top: '3.5rem',
              bottom: '-3rem',
              left: '-2.5rem',
              right: '-2.5rem',
              backgroundColor: '#0e1109',
              zIndex: 0,
            }}
          />
          {/* Subtle camo on base */}
          <div
            style={{
              position: 'absolute',
              top: '3.5rem',
              bottom: '-3rem',
              left: '-2.5rem',
              right: '-2.5rem',
              backgroundImage: "url('/images/new-camo.jpg')",
              backgroundSize: '420px auto',
              backgroundRepeat: 'repeat',
              opacity: 0.07,
              zIndex: 1,
            }}
          />

          {/* ── Composed row: image left + text right ─────────────── */}
          <div className="relative z-10 flex flex-col lg:flex-row items-start">

            {/* ── Image box ──────────────────────────────────────── */}
            <div className="w-full lg:w-[58%] flex-shrink-0 shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
              <div className="relative overflow-hidden" style={{ paddingBottom: '126%' }}>
                <MilitaryImage
                  src={images.journeyHero.src}
                  alt={images.journeyHero.alt}
                  fill
                  objectFit="cover"
                  className="object-cover"
                  placeholderLabel="Jake — Journey"
                  priority
                />
                {/* Soft right-edge fade into overlap (desktop only) */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-20 bg-gradient-to-r from-transparent to-black/25 pointer-events-none" />
              </div>
            </div>

            {/* ── Text box ───────────────────────────────────────── */}
            <div
              className="w-full lg:w-[46%] flex-shrink-0 bg-white
                         mt-6 lg:mt-20
                         lg:-ml-[4%]
                         shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              style={{ position: 'relative', zIndex: 20 }}
            >
              <div className="px-7 sm:px-10 lg:px-12 pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-24 lg:pb-36">

                {/* Label */}
                <p className="text-[0.65rem] tracking-[0.45em] uppercase font-mono text-gray-400 mb-4">
                  Military Working Dog
                </p>

                {/* Name */}
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-none mb-1">
                  Jake
                </h2>
                <p className="font-mono text-[0.65rem] tracking-[0.35em] text-gray-400 uppercase mb-8">
                  2012 — 2026
                </p>

                {/* Rule */}
                <div className="w-10 h-px bg-gray-300 mb-8" />

                {/* Story body */}
                <div className="space-y-5 text-gray-700 text-sm leading-[1.85]">
                  <p>
                    Jake was never the loudest in the room. He was calm, observant, and
                    strangely human in the way he carried himself. Whether he was watching
                    from a helicopter, laying in the dirt beside the guys, or sleeping
                    through absolute chaos, he always looked like he understood more than
                    he let on.
                  </p>
                  <p>
                    He became part of every moment naturally — training days, long nights,
                    road trips, inside jokes, and quiet mornings. Some dogs follow people.
                    Jake felt more like he walked beside them.
                  </p>
                  <p>
                    Some dogs become memories. Jake became part of the atmosphere itself —
                    the kind of presence that made a room feel calmer just by being in it.
                    Steady, loyal, unbothered, and somehow unforgettable.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: '1rem' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 text-center">
          <p className="font-serif italic text-white text-sm max-w-md mx-auto leading-relaxed">
            &ldquo;I never counted the years. I only counted the men who came back.&rdquo;
          </p>
          <p className="mt-4 text-white text-xs tracking-[0.35em] uppercase font-mono">
            — Jake
          </p>
        </div>
      </footer>

    </div>
  )
}
