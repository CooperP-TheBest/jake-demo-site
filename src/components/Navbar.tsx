'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/journey', label: 'Journey' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <nav className="sticky top-0 left-0 right-0 z-50">

      {/* Layer 1 — solid dark base (adjusts opacity on scroll) */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          backgroundColor: scrolled
            ? 'rgba(8, 10, 7, 0.93)'
            : 'rgba(8, 10, 7, 0.72)',
        }}
      />

      {/* Layer 2 — camo ON TOP of dark base so it's actually visible */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/new-camo.jpg')",
          backgroundSize: '420px auto',
          backgroundRepeat: 'repeat',
          opacity: 0.20,
        }}
      />

      {/* Layer 3 — bottom border when scrolled */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          backgroundColor: 'rgba(255,255,255,0.12)',
          opacity: scrolled ? 1 : 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-12 lg:h-14">

          {/* Logo */}
          <Link href="/" className="group" aria-label="Jake — Home">
            <span className="text-white font-serif text-lg tracking-[0.32em] uppercase group-hover:text-white/65 transition-colors duration-300">
              Jake
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`relative text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-300 pb-1 ${
                      active ? 'text-white' : 'text-white hover:text-white'
                    }`}
                  >
                    {label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-white/45" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-px bg-white/75 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
            <span className={`block w-5 h-px bg-white/75 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-white/75 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`relative z-10 md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          backgroundColor: 'rgba(8,10,7,0.97)',
          borderTop: menuOpen ? '1px solid rgba(255,255,255,0.07)' : 'none',
        }}
      >
        <ul className="flex flex-col px-6 py-3 gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center py-3 text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-200 ${
                    active ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {active && <span className="w-3 h-px bg-white/50 mr-3 flex-shrink-0" />}
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
