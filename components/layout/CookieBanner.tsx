'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type Prefs = { analytics: boolean; marketing: boolean }

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [configOpen, setConfigOpen] = useState(false)
  const [prefs, setPrefs] = useState<Prefs>({ analytics: false, marketing: false })

  useEffect(() => {
    const stored = localStorage.getItem('cookie_consent')
    if (!stored) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem(
      'cookie_consent',
      JSON.stringify({ necessary: true, analytics: true, marketing: true })
    )
    setVisible(false)
  }

  const reject = () => {
    localStorage.setItem(
      'cookie_consent',
      JSON.stringify({ necessary: true, analytics: false, marketing: false })
    )
    setVisible(false)
  }

  const savePrefs = () => {
    localStorage.setItem(
      'cookie_consent',
      JSON.stringify({ necessary: true, ...prefs })
    )
    setVisible(false)
    setConfigOpen(false)
  }

  if (!visible) return null

  return (
    <>
      {/* Config modal */}
      {configOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setConfigOpen(false)}
            aria-hidden="true"
          />
          <div className="relative bg-surface border border-white/[0.1] rounded-xl p-6 sm:p-8 max-w-md w-full shadow-card z-10 max-h-[90vh] overflow-y-auto">
            <h2
              id="cookie-modal-title"
              className="font-heading font-bold text-text-main text-xl mb-2"
            >
              Configuración de cookies
            </h2>
            <p className="font-body text-muted text-sm leading-relaxed mb-7">
              Elige qué cookies deseas aceptar. Las estrictamente necesarias no pueden desactivarse.
            </p>

            <div className="space-y-3 mb-7">
              {/* Necessary - locked */}
              <CookieRow
                title="Estrictamente necesarias"
                desc="Esenciales para el funcionamiento correcto del sitio web."
                locked
                enabled
              />

              {/* Analytics */}
              <CookieRow
                title="Cookies analíticas"
                desc="Nos ayudan a entender cómo se usa el sitio (Google Analytics, anónimo)."
                enabled={prefs.analytics}
                onToggle={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
                label="Activar cookies analíticas"
              />

              {/* Marketing */}
              <CookieRow
                title="Cookies de marketing"
                desc="Permiten mostrar publicidad relevante según tus intereses."
                enabled={prefs.marketing}
                onToggle={() => setPrefs((p) => ({ ...p, marketing: !p.marketing }))}
                label="Activar cookies de marketing"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={savePrefs}
                className="flex-1 bg-primary hover:bg-primary-light text-white font-heading font-semibold text-sm py-3 rounded transition-colors"
              >
                Guardar selección
              </button>
              <button
                onClick={() => setConfigOpen(false)}
                className="px-4 border border-white/[0.1] text-muted hover:text-text-main font-body text-sm rounded transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Banner */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-5"
        role="region"
        aria-label="Aviso de cookies"
        aria-live="polite"
      >
        <div className="max-w-5xl mx-auto bg-surface border border-white/[0.1] rounded-xl px-5 py-4 sm:px-6 shadow-card">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="flex-1 font-body text-muted text-sm leading-relaxed">
              Utilizamos cookies propias y de terceros para mejorar tu experiencia.{' '}
              <Link href="/cookies" className="text-primary hover:underline" target="_blank" rel="noopener">
                Política de cookies
              </Link>
              .
            </p>
            <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
              <button
                onClick={() => setConfigOpen(true)}
                className="font-body text-xs sm:text-sm text-muted hover:text-text-main border border-white/[0.1] hover:border-white/20 px-3.5 py-2 rounded transition-colors"
              >
                Configurar
              </button>
              <button
                onClick={reject}
                className="font-body text-xs sm:text-sm text-muted hover:text-text-main border border-white/[0.1] hover:border-white/20 px-3.5 py-2 rounded transition-colors"
              >
                Rechazar
              </button>
              <button
                onClick={accept}
                className="font-body text-xs sm:text-sm font-semibold bg-primary hover:bg-primary-light text-white px-4 py-2 rounded transition-colors"
              >
                Aceptar todo
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function CookieRow({
  title,
  desc,
  enabled,
  locked,
  onToggle,
  label,
}: {
  title: string
  desc: string
  enabled: boolean
  locked?: boolean
  onToggle?: () => void
  label?: string
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-4 bg-bg rounded-lg border border-white/[0.06]">
      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-semibold text-text-main text-sm mb-0.5">{title}</h3>
        <p className="font-body text-muted text-xs leading-relaxed">{desc}</p>
      </div>
      <div className="flex-shrink-0 mt-0.5">
        {locked ? (
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-5 bg-primary rounded-full flex items-center justify-end pr-0.5">
              <div className="w-4 h-4 bg-white rounded-full" />
            </div>
            <span className="font-body text-muted text-[10px]">Siempre</span>
          </div>
        ) : (
          <button
            role="switch"
            aria-checked={enabled}
            aria-label={label}
            onClick={onToggle}
            className={`w-10 h-5 rounded-full transition-colors flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              enabled ? 'bg-primary justify-end pr-0.5' : 'bg-white/10 justify-start pl-0.5'
            }`}
          >
            <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
          </button>
        )}
      </div>
    </div>
  )
}
