import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad | Industrias Lekue',
  description: 'Política de privacidad de Industrias Lekue S.L. — tratamiento de datos personales.',
  robots: { index: false, follow: false },
}

export default function PrivacidadPage() {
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
            Política de Privacidad
          </h1>
          <p className="font-body text-muted text-sm">Última actualización: 10 de junio de 2026</p>
        </div>

        <div className="legal-prose">
          <h2>1. Responsable del tratamiento</h2>
          <ul>
            <li><strong>Responsable:</strong> Industrias Lekue S.L</li>
            <li><strong>CIF/NIF:</strong> B12345678</li>
            <li><strong>Domicilio:</strong> Pl. Industrial la Torrecilla, 0, 14013 Córdoba</li>
            <li><strong>Correo electrónico:</strong> lekue@industriaslekue.com</li>
          </ul>

          <h2>2. Finalidad del tratamiento</h2>
          <p>
            En Industrias Lekue S.L tratamos la información que nos facilitan las personas
            interesadas con las siguientes finalidades:
          </p>
          <ul>
            <li>Gestionar las solicitudes de contacto realizadas a través del formulario web.</li>
            <li>Enviar comunicaciones comerciales cuando el usuario haya consentido expresamente.</li>
            <li>Prestar los servicios contratados.</li>
            <li>Cumplir con las obligaciones legales aplicables.</li>
          </ul>

          <h2>3. Legitimación del tratamiento</h2>
          <p>La base legal para el tratamiento de sus datos es:</p>
          <ul>
            <li>
              <strong>Consentimiento del interesado</strong> (artículo 6.1.a del RGPD) para el
              envío de comunicaciones comerciales.
            </li>
            <li>
              <strong>Ejecución de un contrato</strong> (artículo 6.1.b del RGPD) para la
              prestación de servicios.
            </li>
            <li>
              <strong>Interés legítimo</strong> (artículo 6.1.f del RGPD) para la gestión de
              consultas.
            </li>
            <li>
              <strong>Obligación legal</strong> (artículo 6.1.c del RGPD) para el cumplimiento
              de normativa fiscal y mercantil.
            </li>
          </ul>

          <h2>4. Destinatarios de los datos</h2>
          <p>
            Sus datos personales no serán cedidos a terceros salvo obligación legal. En caso
            de utilizar servicios de terceros para el funcionamiento de esta web (hosting,
            analítica, email marketing), estos actuarán como encargados del tratamiento bajo
            contrato que garantiza el cumplimiento del RGPD.
          </p>

          <h2>5. Derechos del interesado</h2>
          <p>
            Puede ejercer los siguientes derechos dirigiéndose a{' '}
            <a href="mailto:lekue@industriaslekue.com">lekue@industriaslekue.com</a>:
          </p>
          <ul>
            <li><strong>Acceso:</strong> conocer qué datos personales tenemos sobre usted.</li>
            <li><strong>Rectificación:</strong> modificar datos inexactos o incompletos.</li>
            <li><strong>Supresión:</strong> solicitar la eliminación de sus datos.</li>
            <li><strong>Oposición:</strong> oponerse al tratamiento de sus datos.</li>
            <li><strong>Limitación:</strong> solicitar la limitación del tratamiento.</li>
            <li><strong>Portabilidad:</strong> recibir sus datos en formato estructurado.</li>
          </ul>
          <p>
            Asimismo, tiene derecho a presentar una reclamación ante la{' '}
            <strong>Agencia Española de Protección de Datos</strong> (
            <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
              www.aepd.es
            </a>
            ).
          </p>

          <h2>6. Conservación de los datos</h2>
          <p>
            Los datos personales se conservarán mientras se mantenga la relación comercial o
            durante el tiempo necesario para cumplir con las obligaciones legales. Una vez
            finalizada la relación, los datos se bloquearán durante los plazos legalmente
            previstos.
          </p>

          <h2>7. Medidas de seguridad</h2>
          <p>
            Industrias Lekue S.L ha adoptado las medidas técnicas y organizativas necesarias
            para garantizar la seguridad de los datos personales y evitar su alteración,
            pérdida, tratamiento o acceso no autorizado, conforme al estado de la tecnología
            y la naturaleza de los datos almacenados.
          </p>
        </div>
      </div>
    </div>
  )
}
