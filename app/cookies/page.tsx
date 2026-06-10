import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Cookies | Industrias Lekue',
  description: 'Política de cookies de Industrias Lekue S.L.',
  robots: { index: false, follow: false },
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0f0f23' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-28 lg:py-36">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-body text-muted text-sm hover:text-text-main transition-colors mb-10"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M11.5 7H2.5M6 3.5L2.5 7 6 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Volver al inicio
        </Link>

        <div className="border-l-2 border-primary pl-5 mb-10">
          <h1 className="font-heading font-extrabold text-text-main text-3xl lg:text-4xl mb-1">
            Política de Cookies
          </h1>
          <p className="font-body text-muted text-sm">Última actualización: 10 de junio de 2026</p>
        </div>

        <div className="legal-prose">
          <h2>¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que los sitios web almacenan en su
            dispositivo cuando los visita. Se utilizan ampliamente para hacer que los sitios
            web funcionen de manera más eficiente y para proporcionar información a los
            propietarios del sitio.
          </p>

          <h2>¿Quién es el responsable del uso de cookies en esta web?</h2>
          <ul>
            <li><strong>Responsable:</strong> Industrias Lekue S.L</li>
            <li><strong>CIF/NIF:</strong> B12345678</li>
            <li>
              <strong>Correo electrónico:</strong>{' '}
              <a href="mailto:lekue@industriaslekue.com">lekue@industriaslekue.com</a>
            </li>
          </ul>

          <h2>Tipos de cookies que utilizamos</h2>

          <h3>Cookies estrictamente necesarias</h3>
          <p>
            Estas cookies son esenciales para que la web funcione correctamente. No pueden
            desactivarse.
          </p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Proveedor</th>
                <th>Finalidad</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>cookie_consent</td>
                <td>industriaslekue.com</td>
                <td>Almacena preferencias de cookies</td>
                <td>1 año</td>
              </tr>
            </tbody>
          </table>

          <h3>Cookies analíticas</h3>
          <p>
            Nos ayudan a entender cómo interactúan los visitantes con la web, recopilando
            información de forma anónima.
          </p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Proveedor</th>
                <th>Finalidad</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>_ga</td>
                <td>Google Analytics</td>
                <td>Distinguir usuarios</td>
                <td>2 años</td>
              </tr>
              <tr>
                <td>_gid</td>
                <td>Google Analytics</td>
                <td>Distinguir usuarios</td>
                <td>24 horas</td>
              </tr>
            </tbody>
          </table>

          <h3>Cookies de marketing</h3>
          <p>
            Se utilizan para rastrear visitantes a través de las webs con el fin de mostrar
            anuncios relevantes.
          </p>

          <h2>¿Cómo gestionar las cookies?</h2>
          <p>
            Puede configurar sus preferencias de cookies a través del panel de configuración
            de cookies de esta web. También puede gestionar las cookies desde la configuración
            de su navegador:
          </p>
          <ul>
            <li>
              <a
                href="https://support.google.com/chrome/answer/95647"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chrome
              </a>
            </li>
            <li>
              <a
                href="https://support.mozilla.org/es/kb/cookies-informacion-que-los-sitios-web-guardan-en-"
                target="_blank"
                rel="noopener noreferrer"
              >
                Firefox
              </a>
            </li>
            <li>
              <a
                href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
                target="_blank"
                rel="noopener noreferrer"
              >
                Safari
              </a>
            </li>
            <li>
              <a
                href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                target="_blank"
                rel="noopener noreferrer"
              >
                Edge
              </a>
            </li>
          </ul>

          <h2>Actualizaciones de esta política</h2>
          <p>
            Industrias Lekue S.L se reserva el derecho de modificar esta política de cookies
            para adaptarla a novedades legislativas o cambios en las cookies utilizadas. Le
            recomendamos revisar esta política periódicamente.
          </p>
        </div>
      </div>
    </div>
  )
}
