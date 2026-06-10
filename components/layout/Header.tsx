'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#hero', label: 'Inicio' },
  { href: '#about', label: 'Nosotros' },
  { href: '#pricing', label: 'Productos' },
  { href: '#contact', label: 'Contacto' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg/95 backdrop-blur-md border-b border-white/[0.06] shadow-card'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Navegación principal"
      >
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
            aria-label="Industrias Lekue — Ir al inicio"
          >
            <div className="w-8 h-8 bg-primary group-hover:bg-primary-light transition-colors rounded flex items-center justify-center flex-shrink-0">
              <span className="text-white font-heading font-black text-[10px] tracking-tight leading-none">IL</span>
            </div>
            <div className="leading-none">
              <span className="font-heading font-bold text-text-main text-[1.1rem] block leading-none">
                Industrias<span className="text-primary"> Lekue</span>
              </span>
              <span className="font-body text-muted text-[10px] tracking-widest uppercase hidden sm:block mt-0.5">
                Material Fontanería
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-7" role="list">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                role="listitem"
                className="font-body text-sm font-medium text-muted hover:text-text-main transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-[width] hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:957201901"
              className="font-body text-sm text-muted hover:text-text-main transition-colors flex items-center gap-1.5"
              aria-label="Llamar: 957 20 19 01"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M1.5 2.5A1 1 0 012.5 1.5h.65c.3 0 .57.19.68.47l.6 1.5a.75.75 0 01-.17.83L3.5 5.1a6.5 6.5 0 003.4 3.4l.77-1.02a.75.75 0 01.83-.17l1.5.6c.28.11.47.38.47.68V9.5A1 1 0 0110 10.5C5.306 10.5 1.5 6.694 1.5 2z" stroke="currentColor" strokeWidth="1.1"/>
              </svg>
              957 20 19 01
            </a>
            <a
              href="#contact"
              className="bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm px-5 py-2.5 rounded transition-colors"
            >
              Contactar
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden p-2 text-text-main hover:bg-white/5 rounded transition-colors"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-px bg-current transition-all origin-top-left ${
                  isOpen ? 'rotate-45 translate-x-px' : ''
                }`}
              />
              <span
                className={`block h-px bg-current transition-all ${
                  isOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block h-px bg-current transition-all origin-bottom-left ${
                  isOpen ? '-rotate-45 translate-x-px' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            isOpen ? 'max-h-80' : 'max-h-0'
          }`}
          aria-hidden={!isOpen}
        >
          <div className="border-t border-white/[0.06] py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-body text-base font-medium text-muted hover:text-text-main py-2.5 px-2 transition-colors"
                tabIndex={isOpen ? 0 : -1}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:957201901"
              className="mt-3 flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm py-3 rounded transition-colors"
              tabIndex={isOpen ? 0 : -1}
            >
              <svg width="14" height="14" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M1.5 2.5A1 1 0 012.5 1.5h.65c.3 0 .57.19.68.47l.6 1.5a.75.75 0 01-.17.83L3.5 5.1a6.5 6.5 0 003.4 3.4l.77-1.02a.75.75 0 01.83-.17l1.5.6c.28.11.47.38.47.68V9.5A1 1 0 0110 10.5C5.306 10.5 1.5 6.694 1.5 2z" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
              957 20 19 01
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
