import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aviso Legal | Industrias Lekue',
  description: 'Aviso legal de Industrias Lekue S.L. conforme a la LSSI-CE.',
  robots: { index: false, follow: false },
}

export default function AvisoLegalPage() {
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
            Aviso Legal
          </h1>
          <p className="font-body text-muted text-sm">
            En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE)
          </p>
        </div>

        <div className="legal-prose">
          <h2>Datos identificativos</h2>
          <ul>
            <li><strong>Titular:</strong> Industrias Lekue S.L</li>
            <li><strong>CIF/NIF:</strong> B12345678</li>
            <li><strong>Domicilio social:</strong> Pl. Industrial la Torrecilla, 0, 14013 Córdoba</li>
            <li>
              <strong>Correo electrónico:</strong>{' '}
              <a href="mailto:lekue@industriaslekue.com">lekue@industriaslekue.com</a>
            </li>
            <li>
              <strong>Sitio web:</strong>{' '}
              <a href="https://www.industriaslekue.com/" target="_blank" rel="noopener noreferrer">
                https://www.industriaslekue.com/
              </a>
            </li>
          </ul>

          <h2>Objeto</h2>
          <p>
            El presente sitio web tiene como finalidad informar sobre los servicios y
            actividades de Industrias Lekue S.L y facilitar el contacto con la empresa.
          </p>

          <h2>Propiedad intelectual e industrial</h2>
          <p>
            Todos los contenidos de esta web (textos, imágenes, diseños, logotipos, código
            fuente, etc.) son propiedad de Industrias Lekue S.L o de terceros que han
            autorizado su uso, y están protegidos por las leyes de propiedad intelectual e
            industrial.
          </p>
          <p>
            Queda prohibida su reproducción, distribución, comunicación pública o
            transformación sin autorización expresa de Industrias Lekue S.L.
          </p>

          <h2>Responsabilidad</h2>
          <p>Industrias Lekue S.L no se hace responsable de:</p>
          <ul>
            <li>Los daños que pudieran derivarse del uso de la web.</li>
            <li>
              La información publicada en sitios web de terceros enlazados desde esta web.
            </li>
            <li>
              Las interrupciones del servicio, errores o fallos de seguridad que pudieran
              producirse.
            </li>
          </ul>

          <h2>Legislación aplicable y jurisdicción</h2>
          <p>
            La relación entre Industrias Lekue S.L y el usuario se rige por la legislación
            española. Para la resolución de cualquier controversia, las partes se someten a
            los Juzgados y Tribunales del domicilio de Industrias Lekue S.L, salvo que la
            normativa aplicable disponga otra cosa.
          </p>
        </div>
      </div>
    </div>
  )
}
