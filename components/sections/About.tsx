'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="8" width="14" height="3" rx="1.5" fill="#043479"/>
        <rect x="3" y="13" width="14" height="3" rx="1.5" fill="#043479" opacity="0.5"/>
        <circle cx="6" cy="9.5" r="1.5" fill="#0a4a9e"/>
        <circle cx="6" cy="14.5" r="1.5" fill="#0a4a9e" opacity="0.5"/>
      </svg>
    ),
    title: 'Stock permanente',
    desc: 'Miles de referencias disponibles de inmediato sin esperas',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 7l7-4 7 4v6l-7 4-7-4V7z" stroke="#043479" strokeWidth="1.3"/>
        <path d="M10 3v14M3 7l7 4 7-4" stroke="#043479" strokeWidth="1.3" opacity="0.5"/>
      </svg>
    ),
    title: 'Entrega rápida',
    desc: 'Distribución en toda la provincia de Córdoba en 48h',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="6.5" stroke="#043479" strokeWidth="1.3"/>
        <path d="M10 7v3.5l2.5 2" stroke="#043479" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Asesoramiento técnico',
    desc: 'Equipo especializado que conoce el producto en profundidad',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 10l4 4 8-8" stroke="#043479" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Calidad garantizada',
    desc: 'Solo materiales de primeras marcas homologadas',
  },
]

export default function About() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-image-wrap', {
          opacity: 0,
          x: -56,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
          },
        })

        gsap.from('.about-text > *', {
          opacity: 0,
          y: 36,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
          },
        })

        gsap.from('.about-feature-card', {
          opacity: 0,
          y: 32,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-features-grid',
            start: 'top 82%',
          },
        })
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-24 lg:py-36 overflow-hidden"
      style={{ background: '#141430' }}
      aria-labelledby="about-heading"
    >
      {/* Oversized background text */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 font-heading font-black pointer-events-none select-none leading-none"
        style={{
          fontSize: 'clamp(7rem, 20vw, 18rem)',
          color: 'rgba(4,52,121,0.035)',
          letterSpacing: '-0.04em',
          transform: 'translateY(-50%) translateX(5%)',
        }}
      >
        LEKUE
      </div>

      {/* Top rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(4,52,121,0.3), transparent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start mb-20">

          {/* ── Image column ── */}
          <div className="about-image-wrap relative">
            {/* Placeholder image */}
            <div
              className="relative rounded-lg overflow-hidden border border-white/[0.07] bg-surface"
              style={{ aspectRatio: '3/4' }}
            >
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(4,52,121,0.12)' }}
                >
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
                    <rect x="6" y="18" width="32" height="6" rx="3" fill="#043479" opacity="0.9"/>
                    <rect x="6" y="28" width="32" height="6" rx="3" fill="#043479" opacity="0.45"/>
                    <circle cx="11" cy="21" r="3" fill="#0a4a9e"/>
                    <circle cx="11" cy="31" r="3" fill="#0a4a9e" opacity="0.45"/>
                    <circle cx="33" cy="21" r="3" fill="#0a4a9e" opacity="0.7"/>
                  </svg>
                </div>
                <div>
                  <p className="font-body text-muted text-sm font-medium">Foto equipo / instalaciones</p>
                  <p className="font-body text-muted/50 text-xs mt-1">800×1066 px · WebP</p>
                </div>
              </div>
            </div>

            {/* Floating stat card — offset outside image boundary */}
            <div
              className="absolute -right-5 top-10 bg-primary text-white rounded-lg px-5 py-4 shadow-glow z-10"
            >
              <p className="font-heading font-black text-3xl leading-none">98%</p>
              <p className="font-body text-white/70 text-xs mt-1 leading-tight max-w-[100px]">
                Clientes profesionales satisfechos
              </p>
            </div>

            {/* Second accent card */}
            <div
              className="absolute -left-4 bottom-12 bg-bg-secondary border border-white/[0.1] rounded-lg px-4 py-3 z-10"
            >
              <p className="font-heading font-bold text-text-main text-xl leading-none">25+</p>
              <p className="font-body text-muted text-xs mt-0.5">años en el sector</p>
            </div>
          </div>

          {/* ── Text column ── */}
          <div className="about-text lg:pt-6 flex flex-col gap-0">
            <div className="section-divider" />
            <span className="font-body text-muted text-xs tracking-[0.2em] uppercase font-medium block mb-5">
              Quiénes somos
            </span>

            <h2
              id="about-heading"
              className="font-heading font-extrabold text-text-main leading-tight mb-5"
              style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.6rem)' }}
            >
              Experiencia en Material Fontanería Córdoba
            </h2>

            <p className="font-body text-muted text-[1rem] leading-relaxed mb-7">
              Con años de experiencia en el sector, Industrias Lekue se ha consolidado como
              referente en material fontanería Córdoba, ofreciendo productos de calidad y
              asesoramiento técnico especializado para profesionales.
            </p>

            <h2 className="font-heading font-bold text-text-main text-xl mb-4">
              Compromiso con Profesionales de la Fontanería
            </h2>

            <p className="font-body text-muted leading-relaxed mb-8">
              Entendemos las necesidades de los fontaneros profesionales. Nuestro equipo
              técnico te ayuda a encontrar exactamente lo que necesitas — con stock disponible
              y tiempos de entrega que respetan tus plazos de obra.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-primary hover:text-primary-light transition-colors group self-start"
            >
              Habla con nuestro equipo
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M2.5 7.5h10M9 4l3.5 3.5L9 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── Features grid ── */}
        <div
          className="about-features-grid grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5"
          aria-label="Ventajas de Industrias Lekue"
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="about-feature-card bg-bg border border-white/[0.07] rounded-lg p-5 hover:border-primary/30 transition-colors group"
            >
              <div
                className="w-10 h-10 rounded flex items-center justify-center mb-4"
                style={{ background: 'rgba(4,52,121,0.12)' }}
              >
                {f.icon}
              </div>
              <h3 className="font-heading font-semibold text-text-main text-sm mb-1.5">
                {f.title}
              </h3>
              <p className="font-body text-muted text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
