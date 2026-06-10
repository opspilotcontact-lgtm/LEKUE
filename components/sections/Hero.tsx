'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

gsap.registerPlugin(useGSAP)

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.from('.hero-badge', { opacity: 0, x: -24, duration: 0.6 })
          .from('.hero-h1', { opacity: 0, y: 48, duration: 0.85 }, '-=0.25')
          .from('.hero-body', { opacity: 0, y: 24, duration: 0.65 }, '-=0.45')
          .from('.hero-cta-group > *', {
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.55,
          }, '-=0.35')
          .from('.hero-stats > *', {
            opacity: 0,
            y: 20,
            stagger: 0.09,
            duration: 0.5,
          }, '-=0.4')
          .from('.hero-visual', { opacity: 0, x: 56, duration: 0.85 }, '-=0.9')
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#0f0f23' }}
      aria-labelledby="hero-heading"
    >
      {/* Dot-grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(4,52,121,0.28) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Left accent bar */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, #043479 30%, #043479 70%, transparent 100%)',
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-[15%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(4,52,121,0.18) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* ── Left: content ── */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2.5 mb-7">
              <span className="inline-block w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <span className="font-body text-muted text-xs tracking-[0.2em] uppercase font-medium">
                Suministro profesional · Córdoba
              </span>
            </div>

            {/* H1 – único en toda la página */}
            <h1
              id="hero-heading"
              className="hero-h1 font-heading font-extrabold text-text-main tracking-tight leading-[1.03] mb-6"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.75rem)' }}
            >
              Material Fontanería
              <span
                className="block"
                style={{
                  color: '#043479',
                  WebkitTextStroke: '1px rgba(255,255,255,0.06)',
                }}
              >
                Córdoba
              </span>
              <span
                className="block font-light text-muted"
                style={{ fontSize: '48%', letterSpacing: '0.04em' }}
              >
                Industrias Lekue
              </span>
            </h1>

            {/* Body */}
            <p className="hero-body font-body text-muted text-base lg:text-[1.05rem] leading-relaxed max-w-[520px] mb-9">
              Somos especialistas en suministro de material fontanería Córdoba
              para profesionales. Amplio catálogo de bridas, repuestos y piezas
              de fontanería con entrega rápida en toda la provincia.
            </p>

            {/* CTA buttons */}
            <div className="hero-cta-group flex flex-col sm:flex-row gap-3 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm px-7 py-4 rounded transition-colors shadow-glow"
              >
                Solicitar información
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                  <path d="M2.5 7.5h10M9 4l3.5 3.5L9 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="tel:957201901"
                className="inline-flex items-center justify-center gap-2 border border-white/[0.12] hover:border-primary/50 text-muted hover:text-text-main font-heading font-semibold text-sm px-7 py-4 rounded transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                  <path d="M1.5 2.5A1 1 0 012.5 1.5h.65c.3 0 .57.19.68.47l.6 1.5a.75.75 0 01-.17.83L3.5 5.1a6.5 6.5 0 003.4 3.4l.77-1.02a.75.75 0 01.83-.17l1.5.6c.28.11.47.38.47.68V9.5A1 1 0 0110 10.5C5.306 10.5 1.5 6.694 1.5 2z" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                957 20 19 01
              </a>
            </div>

            {/* Stats */}
            <div className="hero-stats grid grid-cols-3 gap-6 max-w-[340px]">
              {([
                { value: '25+', label: 'Años de\nexperiencia' },
                { value: '500+', label: 'Referencias\nen stock' },
                { value: '48h', label: 'Entrega\nprovincia' },
              ] as const).map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span
                    className="font-heading font-black leading-none"
                    style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: '#043479' }}
                  >
                    {s.value}
                  </span>
                  <span className="font-body text-muted text-xs leading-tight whitespace-pre-line">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: visual ── */}
          <div className="hero-visual lg:col-span-6 xl:col-span-6 relative hidden sm:block">
            <div className="relative ml-auto max-w-[480px]">
              {/* Decorative tilted border */}
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-primary/25 rounded-lg pointer-events-none"
                style={{ transform: 'rotate(2.5deg) scale(1.03)' }}
              />

              {/* Main placeholder */}
              <div
                className="relative rounded-lg overflow-hidden border border-white/[0.08] bg-surface"
                style={{ aspectRatio: '4/3' }}
              >
                {/* Top stripe */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary" />

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(4,52,121,0.15)' }}
                  >
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <rect x="5" y="14" width="26" height="5" rx="2.5" fill="#043479" opacity="0.9"/>
                      <rect x="5" y="22" width="26" height="5" rx="2.5" fill="#043479" opacity="0.5"/>
                      <circle cx="10" cy="16.5" r="2.5" fill="#0a4a9e"/>
                      <circle cx="10" cy="24.5" r="2.5" fill="#0a4a9e" opacity="0.5"/>
                      <circle cx="26" cy="16.5" r="2.5" fill="#0a4a9e" opacity="0.7"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-body text-muted text-sm font-medium">Foto instalaciones · almacén</p>
                    <p className="font-body text-muted/50 text-xs mt-1">1200×900 px · WebP</p>
                  </div>
                </div>
              </div>

              {/* Floating info chip */}
              <div
                className="absolute -bottom-5 -left-6 bg-primary text-white rounded-lg px-4 py-3.5 shadow-glow"
                style={{ zIndex: 10 }}
              >
                <p className="font-heading font-bold text-lg leading-none">Córdoba</p>
                <p className="font-body text-white/70 text-[11px] mt-0.5">Distribución provincial</p>
              </div>

              {/* Second chip */}
              <div
                className="absolute -top-4 -right-4 bg-bg-secondary border border-primary/30 text-text-main rounded px-3 py-2 text-center"
                style={{ zIndex: 10 }}
              >
                <p className="font-heading font-bold text-base leading-none">+25</p>
                <p className="font-body text-muted text-[10px] mt-0.5">años</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-muted/50 text-[10px] tracking-[0.25em] uppercase">scroll</span>
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(139,139,158,0.4), transparent)' }}
        />
      </div>
    </section>
  )
}
