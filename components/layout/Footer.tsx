import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg border-t border-white/[0.06]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-heading font-black text-[10px] leading-none">IL</span>
              </div>
              <span className="font-heading font-bold text-text-main text-lg leading-none">
                Industrias<span className="text-primary"> Lekue</span>
              </span>
            </div>
            <p className="font-body text-muted text-sm leading-relaxed max-w-xs mb-6">
              Especialistas en suministro de material fontanería Córdoba para
              profesionales. Bridas, repuestos, latón y piezas de fontanería
              con stock permanente.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:957201901"
                className="inline-flex items-center gap-2 font-body text-sm text-muted hover:text-text-main transition-colors group"
                aria-label="Teléfono: 957 20 19 01"
              >
                <svg width="14" height="14" viewBox="0 0 13 13" fill="none" className="text-primary" aria-hidden="true">
                  <path d="M1.5 2.5A1 1 0 012.5 1.5h.65c.3 0 .57.19.68.47l.6 1.5a.75.75 0 01-.17.83L3.5 5.1a6.5 6.5 0 003.4 3.4l.77-1.02a.75.75 0 01.83-.17l1.5.6c.28.11.47.38.47.68V9.5A1 1 0 0110 10.5C5.306 10.5 1.5 6.694 1.5 2z" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                957 20 19 01
              </a>
              <a
                href="mailto:lekue@industriaslekue.com"
                className="inline-flex items-center gap-2 font-body text-sm text-muted hover:text-text-main transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-primary" aria-hidden="true">
                  <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
                  <path d="M1.5 5.5L7 8.5l5.5-3" stroke="currentColor" strokeWidth="1.1"/>
                </svg>
                lekue@industriaslekue.com
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-semibold text-text-main text-xs uppercase tracking-widest mb-5">
              Navegación
            </h3>
            <ul className="space-y-3">
              {[
                { href: '#hero', label: 'Inicio' },
                { href: '#about', label: 'Sobre nosotros' },
                { href: '#pricing', label: 'Productos' },
                { href: '#contact', label: 'Contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-muted hover:text-text-main transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div className="lg:col-span-4">
            <h3 className="font-heading font-semibold text-text-main text-xs uppercase tracking-widest mb-5">
              Dónde estamos
            </h3>
            <address className="not-italic space-y-3">
              <div className="flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true">
                  <path d="M7 7.875A2.625 2.625 0 107 2.625a2.625 2.625 0 000 5.25z" stroke="currentColor" strokeWidth="1.1"/>
                  <path d="M7 13.125S1.75 9.625 1.75 5.25a5.25 5.25 0 0110.5 0c0 4.375-5.25 7.875-5.25 7.875z" stroke="currentColor" strokeWidth="1.1"/>
                </svg>
                <p className="font-body text-sm text-muted leading-relaxed">
                  Pl. Industrial la Torrecilla, 0<br />
                  14013 Córdoba, España
                </p>
              </div>
              <div className="font-body text-sm text-muted space-y-1">
                <div className="flex justify-between max-w-[180px]">
                  <span>Lun–Vie</span>
                  <span className="text-text-main/70">08:00 – 18:00</span>
                </div>
                <div className="flex justify-between max-w-[180px]">
                  <span>Sábado</span>
                  <span className="text-text-main/70">09:00 – 13:00</span>
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted text-center sm:text-left">
            © {year} Industrias Lekue S.L. — CIF B12345678. Todos los derechos reservados.
          </p>
          <nav aria-label="Páginas legales">
            <ul className="flex items-center gap-5 flex-wrap justify-center">
              {[
                { href: '/privacidad', label: 'Privacidad' },
                { href: '/cookies', label: 'Cookies' },
                { href: '/aviso-legal', label: 'Aviso Legal' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-xs text-muted hover:text-text-main transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
