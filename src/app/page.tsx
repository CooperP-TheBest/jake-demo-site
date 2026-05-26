'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const CAMO = "url('/images/new-camo.jpg')"
const CAMO_SIZE = '500px auto'

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-mil-dark">

      {/* ── Hero — full-width cinematic background ── */}
      <section
        className="relative w-full overflow-hidden hero-section"
        style={{ height: 'calc(100vh - 3rem)', minHeight: '560px', backgroundColor: '#080a07' }}
      >
        {/* ── Background image — fills full hero, no aggressive crop ── */}
        {/* objectPosition controlled via .hero-img CSS class (responsive) */}
        <Image
          src="/images/hm-pg-png.png"
          alt="Jake — Military Working Dog"
          fill
          priority
          sizes="100vw"
          className="hero-img"
          style={{ objectFit: 'cover' }}
        />

        {/* ── Cinematic overlays ── */}
        {/* Left-side gradient — stronger on mobile (text zone), lighter on desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent sm:from-black/60 sm:via-black/20" />
        {/* Bottom fade into stats bar */}
        <div className="absolute bottom-0 left-0 right-0 h-48
                        bg-gradient-to-t from-[#080a07] via-[#080a07]/60 to-transparent" />
        {/* Subtle camo grain */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: CAMO, backgroundSize: CAMO_SIZE, backgroundRepeat: 'repeat' }}
        />

        {/* ── Hero text ──
              Mobile:  top-left, over flag/smoke area, Jake visible right-of-frame
              Desktop: bottom-left, within left third (unchanged)           ── */}
        <div className="absolute inset-0 flex items-start sm:items-end">
          <div className="px-6 sm:px-8 lg:px-14 pt-14 sm:pt-0 pb-0 sm:pb-20 lg:pb-28 w-full">
            <div className="max-w-[200px] sm:max-w-[260px] lg:max-w-[380px]">

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-white text-xs tracking-[0.45em] uppercase mb-5 font-mono"
              >
                United States Military Working Dog
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
              >
                A Soldier
                <br />
                <span className="text-white italic">
                  Born <span className="lg:whitespace-nowrap">Four&#8209;Legged.</span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.75 }}
                className="text-white text-sm leading-relaxed mb-10"
              >
                Jake served not for orders or rank — he served because of something
                deeper than training could teach. Loyal beyond measure, brave beyond
                expectation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-3 border border-white/50 text-white hover:bg-white hover:text-mil-dark transition-all duration-300 px-6 py-3 text-xs tracking-[0.3em] uppercase font-medium"
                >
                  View Gallery
                  <span className="text-base leading-none">→</span>
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-3 border border-white/20 text-white hover:border-white/50 transition-all duration-300 px-6 py-3 text-xs tracking-[0.3em] uppercase font-medium"
                >
                  His Journey
                </Link>
              </motion.div>

            </div>
          </div>
        </div>

      </section>

      {/* ── Stat row — solid dark, image stops at the section above ── */}
      <section className="relative border-y border-white/10" style={{ backgroundColor: '#080a07' }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: CAMO,
            backgroundSize: '420px auto',
            backgroundRepeat: 'repeat',
            opacity: 0.20,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x divide-white/10">
          {[
            { label: 'Years of Service', value: '24' },
            { label: 'Missions Completed', value: '40+' },
            { label: 'Lives Protected', value: 'Countless' },
          ].map(({ label, value }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center sm:px-8"
            >
              <p className="font-serif text-4xl text-white mb-2">{value}</p>
              <p className="text-white text-xs tracking-[0.3em] uppercase">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Intro section — solid dark memorial background ────── */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 py-16 sm:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-white text-xs tracking-[0.4em] uppercase mb-6 font-mono">
            In Memoriam
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl text-white mb-8 leading-snug">
            He did not carry a rifle.<br />
            <span className="italic text-white">He carried the mission.</span>
          </h2>
          <p className="text-white leading-relaxed text-base lg:text-lg mb-6">
            Military working dogs are not support staff — they are war fighters.
            Jake understood that from his first deployment. His instincts kept
            patrols safe in terrain where technology failed. His presence steadied
            men in moments when steadiness was everything.
          </p>
          <p className="text-white leading-relaxed text-base">
            Explore his gallery to see the moments that defined his service, or
            read his full journey from the kennels of training to the quiet of an
            earned retirement.
          </p>
        </motion.div>

        <div className="mt-16 flex items-center gap-6 max-w-xs mx-auto">
          <div className="flex-1 h-px bg-white/12" />
          <span className="text-white text-xs tracking-widest font-mono">JAKE</span>
          <div className="flex-1 h-px bg-white/12" />
        </div>
      </section>

      {/* ── Footer — solid dark background ───────────────────── */}
      <footer className="relative border-t border-white/8 bg-mil-dark">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: CAMO, backgroundSize: CAMO_SIZE, backgroundRepeat: 'repeat' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-12 text-center">
          <p className="font-serif italic text-white text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
            &ldquo;I never needed a medal to know why I ran toward the sound.
            Every man I came home with — that was my medal.&rdquo;
          </p>
          <p className="mt-6 text-white text-xs tracking-[0.35em] uppercase font-mono">
            — Jake
          </p>
          <div className="mt-10 h-px w-16 bg-white/10 mx-auto" />
          <p className="mt-6 text-white text-xs tracking-wider">
            A tribute to military working dogs everywhere.
          </p>
        </div>
      </footer>

    </div>
  )
}
