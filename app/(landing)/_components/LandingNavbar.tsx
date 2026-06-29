'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Fitur', href: '#fitur' },
    { label: 'Tema', href: '#tema' },
    { label: 'Harga', href: '#harga' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center">
        <Link href="/" className="font-bold text-lg text-green-600">
          Undangan Digital
        </Link>
        <div className="flex-1" />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-gray-600 hover:text-gray-900'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/auth"
            className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
              scrolled
                ? 'border-gray-300 text-gray-700 hover:bg-gray-50'
                : 'border-white/60 text-white hover:bg-white/10'
            }`}
          >
            Masuk
          </Link>
          <Link
            href="/auth"
            className="text-sm font-medium px-4 py-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors"
          >
            Daftar Gratis
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 rounded-md transition-colors ${
            scrolled ? 'text-gray-700' : 'text-white'
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 py-1"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <Link
              href="/auth"
              className="flex-1 text-center text-sm font-medium px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Masuk
            </Link>
            <Link
              href="/auth"
              className="flex-1 text-center text-sm font-medium px-4 py-2 rounded-full bg-green-500 text-white hover:bg-green-600"
            >
              Daftar Gratis
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
