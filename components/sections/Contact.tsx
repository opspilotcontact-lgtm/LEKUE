'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

type FormData = {
  name: string
  email: string
  phone: string
  message: string
  privacy: boolean
}

type Errors = Partial<Record<keyof FormData, string>>

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.name.trim()) errors.name = 'El nombre es obligatorio'
  if (!data.email.trim()) errors.email = 'El email es obligatorio'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Email no válido'
  if (!data.message.trim()) errors.message = 'El mensaje es obligatorio'
  if (!data.privacy) errors.privacy = 'Debes aceptar la política de privacidad'
  return errors
}

const contactItems = [
  {
    id: 'addr',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 8.5A2 2 0 108 4.5a2 2 0 000 4z" stroke="currentColor" strokeWidth="1.1"/>
        <path d="M8 14.5S2.5 10.5 2.5 7a5.5 5.5 0 0111 0c0 3.5-5.5 7.5-5.5 7.5z" stroke="currentColor" strokeWidth="1.1"/>
      </svg>
    ),
    label: 'Dirección',
    content: 'Pl. Industrial la Torrecilla, 0\n14013 Córdoba, España',
  },
  {
    id: 'tel',
    icon: (
      <svg width="16" height="16" viewBox="0 0 13 13" fill="none" aria-hidden="true">
        <path d="M1.5 2.5A1 1 0 012.5 1.5h.65c.3 0 .57.19.68.47l.6 1.5a.75.75 0 01-.17.83L3.5 5.1a6.5 6.5 0 003.4 3.4l.77-1.02a.75.75 0 01.83-.17l1.5.6c.28.11.47.38.47.68V9.5A1 1 0 0110 10.5C5.306 10.5 1.5 6.694 1.5 2z" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
    label: 'Teléfono',
    content: '957 20 19 01',
    href: 'tel:957201901',
  },
  {
    id: 'email',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
        <path d="M1.5 6l6.5 4.5L14.5 6" stroke="currentColor" strokeWidth="1.1"/>
      </svg>
    ),
    label: 'Email',
    content: 'lekue@industriaslekue.com',
    href: 'mailto:lekue@industriaslekue.com',
  },
]

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null)
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    privacy: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-left > *', {
          opacity: 0,
          x: -40,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
          },
        })
        gsap.from('.contact-right', {
          opacity: 0,
          x: 40,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 73%',
          },
        })
      })
    },
    { scope: containerRef }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value =
      e.target.type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n })
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: '#0f0f23' }}
      aria-labelledby="contact-heading"
    >
      {/* Top rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(4,52,121,0.25), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="mb-10">
          <div className="section-divider" />
          <span className="font-body text-muted text-xs tracking-[0.2em] uppercase font-medium">
            Ponte en contacto
          </span>
        </div>

        {/* Split card */}
        <div className="grid grid-cols-1 lg:grid-cols-5 rounded-2xl overflow-hidden border border-white/[0.08] shadow-card">

          {/* ── Left panel: info ── */}
          <div
            className="lg:col-span-2 relative p-8 lg:p-12 overflow-hidden"
            style={{ background: '#043479' }}
          >
            {/* Pattern */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.12] pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            <div className="contact-left relative z-10 h-full flex flex-col">
              <div>
                <h2
                  id="contact-heading"
                  className="font-heading font-extrabold text-white leading-tight mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)' }}
                >
                  Contacta con Industrias Lekue Córdoba
                </h2>
                <p className="font-body text-white/65 text-sm leading-relaxed mb-8">
                  Visita nuestras instalaciones en Córdoba o contacta con nuestro
                  equipo para recibir asesoramiento personalizado sobre material
                  fontanería y realizar tus pedidos.
                </p>
              </div>

              {/* Contact details */}
              <ul className="space-y-5 flex-1" aria-label="Datos de contacto">
                {contactItems.map((item) => (
                  <li key={item.id} className="flex items-start gap-3.5">
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 text-white"
                      style={{ background: 'rgba(255,255,255,0.1)' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-body text-white/45 text-[11px] uppercase tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-body text-white text-sm font-medium hover:text-white/80 transition-colors whitespace-pre-line"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="font-body text-white text-sm font-medium whitespace-pre-line">
                          {item.content}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Hours */}
              <div className="mt-8 pt-7 border-t border-white/[0.15]">
                <h2 className="font-heading font-semibold text-white text-sm mb-3">
                  Ubicación y Horarios de Atención
                </h2>
                <div className="space-y-1.5">
                  {[
                    { day: 'Lunes – Viernes', hours: '08:00 – 18:00' },
                    { day: 'Sábado', hours: '09:00 – 13:00' },
                    { day: 'Domingo', hours: 'Cerrado' },
                  ].map((row) => (
                    <div
                      key={row.day}
                      className="flex justify-between font-body text-sm"
                    >
                      <span className="text-white/55">{row.day}</span>
                      <span className="text-white font-medium">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right panel: form ── */}
          <div
            className="contact-right lg:col-span-3 p-8 lg:p-12"
            style={{ background: '#1a1a3e' }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center min-h-[380px] gap-5">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(4,52,121,0.18)' }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M6 14l5.5 5.5L22 9" stroke="#043479" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-text-main text-2xl mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="font-body text-muted text-sm">
                    Nos pondremos en contacto contigo en breve.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Formulario de contacto"
              >
                <div className="section-divider" />
                <h2 className="font-heading font-bold text-text-main text-2xl mb-8">
                  Envíanos un mensaje
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <Field
                    id="contact-name"
                    label="Nombre completo *"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Tu nombre"
                    error={errors.name}
                  />
                  <Field
                    id="contact-email"
                    label="Email *"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="tu@email.com"
                    error={errors.email}
                  />
                </div>

                <div className="mb-4">
                  <Field
                    id="contact-phone"
                    label="Teléfono"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="Opcional"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-muted text-sm mb-1.5"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="¿En qué podemos ayudarte?"
                    className={`w-full rounded px-4 py-3 font-body text-text-main text-sm bg-bg border transition-colors resize-none focus:outline-none placeholder:text-muted/35 ${
                      errors.message
                        ? 'border-red-500/60 focus:border-red-400'
                        : 'border-white/[0.08] focus:border-primary'
                    }`}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'msg-error' : undefined}
                  />
                  {errors.message && (
                    <p id="msg-error" className="font-body text-red-400 text-xs mt-1" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Privacy checkbox */}
                <div className="mb-7">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={form.privacy}
                      onChange={set('privacy')}
                      className="mt-0.5 w-4 h-4 accent-primary flex-shrink-0 cursor-pointer"
                      aria-required="true"
                      aria-invalid={!!errors.privacy}
                      aria-describedby={errors.privacy ? 'privacy-error' : undefined}
                    />
                    <span className="font-body text-muted text-xs leading-relaxed group-hover:text-text-main/70 transition-colors">
                      He leído y acepto la{' '}
                      <Link
                        href="/privacidad"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Política de Privacidad
                      </Link>{' '}
                      de Industrias Lekue S.L. *
                    </span>
                  </label>
                  {errors.privacy && (
                    <p id="privacy-error" className="font-body text-red-400 text-xs mt-1 ml-7" role="alert">
                      {errors.privacy}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm px-8 py-4 rounded transition-colors shadow-glow"
                >
                  Enviar mensaje
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = 'text',
  autoComplete,
  value,
  onChange,
  placeholder,
  error,
}: {
  id: string
  label: string
  type?: string
  autoComplete?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  error?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-body text-muted text-sm mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded px-4 py-3 font-body text-text-main text-sm bg-bg border transition-colors focus:outline-none placeholder:text-muted/35 ${
          error
            ? 'border-red-500/60 focus:border-red-400'
            : 'border-white/[0.08] focus:border-primary'
        }`}
        aria-required={label.includes('*')}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="font-body text-red-400 text-xs mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
