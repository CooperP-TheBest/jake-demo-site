'use client'

import { motion } from 'framer-motion'
import GalleryCarousel from '@/components/GalleryCarousel'

const CAMO = "url('/images/new-camo.jpg')"
const CAMO_SIZE = '480px auto'

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-mil-dark">

      {/* ── Gallery intro — separate from navbar ─────────────── */}
      <section className="relative border-b border-white/8">
        {/* Layer 1 — solid dark base */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(8, 10, 7, 0.88)' }}
        />
        {/* Layer 2 — camo ON TOP of dark base so it's visible */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: CAMO,
            backgroundSize: CAMO_SIZE,
            backgroundRepeat: 'repeat',
            opacity: 0.20,
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-10 sm:py-12 lg:py-16 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-white text-xs tracking-[0.45em] uppercase font-mono mb-3"
          >
            Field Archive
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="font-serif text-4xl lg:text-5xl text-white mb-5 leading-tight"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="text-white text-sm lg:text-base max-w-md mx-auto leading-relaxed"
          >
            Five moments from Jake&rsquo;s service. Each one a chapter. Together, a
            record of what it means to serve without question.
          </motion.p>
        </div>
      </section>

      {/* ── Carousel ─────────────────────────────────────────── */}
      <section className="py-10 sm:py-14 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <GalleryCarousel />
        </motion.div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-white/8 mt-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 text-center">
          <p className="font-serif italic text-white text-sm max-w-md mx-auto leading-relaxed">
            &ldquo;These are not just photographs. They are evidence that he was
            here, that he mattered, that he served.&rdquo;
          </p>
          <p className="mt-4 text-white text-xs tracking-[0.35em] uppercase font-mono">
            — Jake
          </p>
        </div>
      </footer>
    </div>
  )
}
