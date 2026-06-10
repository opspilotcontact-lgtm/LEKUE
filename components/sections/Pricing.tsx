'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    h2: 'Bridas y Accesorios de Fontanería',
    desc: 'Amplia gama de bridas de alta calidad para instalaciones profesionales. Desde bridas de tornillo hasta abrazaderas especiales para todo tipo de tuberías y diámetros.',
    tags: ['Bridas tornillo', 'Abrazaderas', 'Bridas fundición', 'Accesorios fijación'],
    featured: false,
  },
  {
    num: '02',
    h2: 'Repuestos Fontanería Córdoba Profesionales',
    desc: 'Todos los repuestos que necesitas para mantener y reparar instalaciones. Amplio stock de piezas de recambio con disponibilidad inmediata en nuestra sede de Córdoba.',
    tags: ['Juntas y sellos', 'Válvulas recambio', 'Mecanismos', 'Griferías'],
    featured: true,
  },
  {
    num: '03',
    h2: 'Latón Córdoba - Piezas y Accesorios',
    desc: 'Piezas de latón de máxima durabilidad para instalaciones que exigen calidad superior. Codos, tes, manguitos y conectores en latón de primera calidad.',
    tags: ['Codos latón', 'Tes latón', 'Manguitos', 'Conectores'],
    featured: false,
  },
  {
    num: '04',
    h2: 'Piezas de Fontanería Córdoba Especializadas',
    desc: 'Piezas especiales y técnicas para instalaciones complejas. Soluciones para obra nueva, reformas y mantenimiento industrial. Consulta disponibilidad de referencias.',
    tags: ['Piezas especiales', 'Colectores', 'Distribuidores', 'A medida'],
    featured: false,
  },
]

export default function Pricing() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pricing-intro > *', {
          opacity: 0,
          y: 28,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
          },
        })

        gsap.from('.service-card', {
          opacity: 0,
          y: 48,
          duration: 0.7,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
          },
        })

        gsap.from('.pricing-cta', {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.pricing-cta',
            start: 'top 85%',
          },
        })
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="pricing"
      ref={containerRef}
      className="relative py-24 lg:py-36 overflow-hidden"
      style={{ background: '#141430' }}
      aria-labelledby="pricing-heading"
    >
      {/* Decorative rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(4,52,121,0.3), transparent)' }}
      />

      {/* Background number */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-1/2 -translate-y-1/2 font-heading font-black pointer-events-none select-none leading-none"
        style={{
          fontSize: 'clamp(8rem, 22vw, 20rem)',
          color: 'rgba(4,52,121,0.03)',
          letterSpacing: '-0.05em',
          transform: 'translateY(-50%) translateX(-5%)',
        }}
      >
        04
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="pricing-intro mb-14 lg:mb-16 max-w-2xl">
          <div className="section-divider" />
          <span className="font-body text-muted text-xs tracking-[0.2em] uppercase font-medium block mb-5">
            Nuestros productos
          </span>
          <h2
            id="pricing-heading"
            className="font-heading font-extrabold text-text-main leading-tight mb-4"
            style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.6rem)' }}
          >
            Catálogo de Material de Fontanería
          </h2>
          <p className="font-body text-muted text-[1rem] leading-relaxed">
            Ofrecemos una amplia gama de productos especializados para fontaneros
            profesionales, desde bridas de alta calidad hasta repuestos específicos y
            piezas de latón duraderas.
          </p>
        </div>

        {/* Grid — asymmetric: featured card spans 2 rows on xl */}
        <div
          className="services-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-10"
          aria-label="Catálogo de productos"
        >
          {services.map((s) => (
            <article
              key={s.h2}
              className={`service-card group relative rounded-xl border transition-all ${
                s.featured
                  ? 'md:col-span-2 xl:col-span-1 xl:row-span-2 border-primary/35 bg-bg hover:border-primary/60'
                  : 'border-white/[0.07] bg-bg hover:border-primary/30'
              }`}
              style={{
                boxShadow: s.featured ? '0 0 30px rgba(4,52,121,0.15)' : undefined,
              }}
            >
              <div className="p-6 lg:p-8 h-full flex flex-col">
                {s.featured && (
                  <div className="absolute top-5 right-5">
                    <span className="font-body text-[11px] font-semibold bg-primary text-white px-2.5 py-1 rounded-full">
                      Más solicitado
                    </span>
                  </div>
                )}

                {/* Big number */}
                <div
                  aria-hidden="true"
                  className="font-heading font-black leading-none mb-5 select-none"
                  style={{
                    fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                    color: s.featured ? 'rgba(4,52,121,0.35)' : 'rgba(4,52,121,0.18)',
                  }}
                >
                  {s.num}
                </div>

                <h2 className="font-heading font-bold text-text-main leading-snug mb-3 group-hover:text-white transition-colors text-lg lg:text-xl">
                  {s.h2}
                </h2>

                <p className="font-body text-muted text-sm leading-relaxed mb-5 flex-1">
                  {s.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6" aria-label="Categorías">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-[11px] text-muted/75 bg-surface border border-white/[0.06] px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`inline-flex items-center gap-1.5 font-heading font-semibold text-sm transition-colors group-inner self-start ${
                    s.featured
                      ? 'bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded'
                      : 'text-primary hover:text-primary-light'
                  }`}
                >
                  Consultar disponibilidad
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CTA banner */}
        <div
          className="pricing-cta rounded-xl border border-primary/[0.2] p-7 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: 'rgba(4,52,121,0.07)' }}
        >
          <div>
            <h3 className="font-heading font-bold text-text-main text-xl mb-1">
              ¿Buscas una referencia específica?
            </h3>
            <p className="font-body text-muted text-sm">
              Nuestro equipo técnico puede localizar cualquier pieza o material para tu instalación.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm px-7 py-3.5 rounded transition-colors shadow-glow whitespace-nowrap"
          >
            Solicitar catálogo
          </a>
        </div>
      </div>
    </section>
  )
}
