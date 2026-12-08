function PrivacyView() {
  return (
    <section className="privacy-page" aria-labelledby="privacy-title">
      <header className="privacy-page__header">
        <p className="privacy-page__eyebrow">WOD Explorer 2.0</p>
        <h1 id="privacy-title">Política de privacidad</h1>
        <p>
          En WOD Explorer 2.0 nos tomamos en serio la privacidad de nuestros
          usuarios. En esta política explicamos qué datos personales
          recopilamos, para qué los utilizamos, cómo se almacenan y qué derechos
          tienen los usuarios sobre su información.
        </p>
      </header>

      <section className="privacy-page__section">
        <h2>Información del titular</h2>

        <p>
          WOD Explorer 2.0 es un proyecto desarrollado y gestionado por Delfín
          Rojas, como persona física.
        </p>

        <p>
          Contacto: <a href="mailto:delfoking@gmail.com">delfoking@gmail.com</a>
        </p>
      </section>

      <div className="privacy-page__sections">
        <section className="privacy-page__section">
          <h2>Datos identificados en la aplicación</h2>
          <p>
            El registro local solicita nombre de usuario, correo electrónico y
            contraseña. La aplicación conserva un hash de la contraseña, no la
            contraseña en texto plano.
          </p>
          <p>
            Si se usa el acceso con Google, la configuración solicita OpenID,
            perfil y correo. El código utiliza el correo verificado y el
            identificador de usuario del proveedor para vincular la cuenta.
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Actividad de entrenamiento</h2>
          <p>
            Las cuentas pueden crear WODs personales y registrar resultados de
            entrenamiento, como fecha de realización, repeticiones, carga,
            distancia, duración, tiempos, rondas y estado de finalización.
          </p>
          <p>
            El modelo de la aplicación trata los WODs personales y los
            resultados como recursos privados del usuario autenticado.
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Sesión y almacenamiento técnico</h2>
          <p>
            Tras iniciar sesión, el frontend guarda un token de sesión JWT en el
            almacenamiento local del navegador y lo envía en las solicitudes
            autenticadas.
          </p>
          <p>
            El acceso con Google emplea un intercambio temporal vinculado a la
            sesión del navegador. La configuración exacta de cookies y de
            infraestructura en producción debe confirmarse antes de publicarla
            como información definitiva.
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Finalidades y bases jurídicas</h2>

          <p>
            Los datos personales se utilizan para gestionar las cuentas de
            usuario, permitir el acceso a la aplicación y ofrecer sus
            funcionalidades de entrenamiento, incluyendo la creación de WODs
            personales y el registro de resultados.
          </p>

          <p>
            Estos tratamientos se basan en la ejecución del servicio solicitado
            por el usuario, conforme al artículo 6.1.b del RGPD, en la medida en
            que sean necesarios para prestarlo.
          </p>

          <p>
            WOD Explorer también utiliza Google Analytics para obtener
            estadísticas de utilización y mejorar la aplicación.
          </p>

          <p>
            Este tratamiento se basa en el consentimiento del usuario, conforme
            al artículo 6.1.a del RGPD. Las cookies analíticas son opcionales y
            pueden rechazarse o modificar su configuración desde las
            preferencias de cookies.
          </p>
        </section>
        <section className="privacy-page__section">
          <h2>Proveedores tecnológicos y almacenamiento</h2>

          <p>
            WOD Explorer 2.0 utiliza Render para alojar la aplicación web y su
            servidor backend.
          </p>

          <p>
            Los datos de las cuentas de usuario y los resultados de
            entrenamiento se almacenan en una base de datos MySQL gestionada
            mediante Enzonic Databases.
          </p>

          <p>
            La aplicación permite iniciar sesión con Google y utiliza Google
            Analytics para obtener estadísticas cuando el usuario acepta las
            cookies analíticas.
          </p>

          <p>
            El sitio también utiliza Google Fonts para cargar determinadas
            tipografías.
          </p>

          <p>
            El servidor backend de WOD Explorer 2.0 está alojado en Frankfurt
            (Alemania), mediante Render. El frontend se distribuye a través de
            una red global de distribución de contenidos.
          </p>

          <p>
            La base de datos MySQL está alojada en Estados Unidos mediante
            Enzonic Databases. Las conexiones a la base de datos requieren TLS
            para proteger los datos en tránsito.
          </p>

          <p>
            Las garantías jurídicas aplicables a las transferencias
            internacionales de datos están pendientes de verificación.
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Conservación y eliminación de datos</h2>

          <p>
            Los datos de las cuentas y de la actividad de entrenamiento se
            conservan mientras resulten necesarios para prestar los servicios de
            WOD Explorer 2.0.
          </p>

          <p>
            Los usuarios pueden solicitar la eliminación de su cuenta y de los
            datos personales asociados, incluidos sus resultados de
            entrenamiento y WODs personales, escribiendo a{" "}
            <a href="mailto:delfoking@gmail.com">delfoking@gmail.com</a>.
          </p>
          <p>
            Las solicitudes se atenderán conforme a la normativa de protección
            de datos, teniendo en cuenta las posibles obligaciones legales de
            conservación.
          </p>

          <p>
            Los plazos de conservación de registros técnicos y copias de
            seguridad están pendientes de verificación.
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Derechos de los usuarios</h2>

          <p>
            Los usuarios de WOD Explorer 2.0 pueden ejercer sus derechos de
            acceso, rectificación, supresión, oposición, limitación del
            tratamiento y portabilidad de sus datos personales, cuando resulten
            aplicables.
          </p>

          <p>
            Para ejercer estos derechos, pueden enviar una solicitud a{" "}
            <a href="mailto:delfoking@gmail.com">delfoking@gmail.com</a>,
            indicando el derecho que desean ejercer.
          </p>

          <p>
            Las solicitudes se atenderán sin dilación indebida y, como regla
            general, en el plazo máximo de un mes desde su recepción. Si resulta
            necesario verificar la identidad del solicitante, podrá requerirse
            información adicional proporcionada a esa finalidad.
          </p>

          <p>
            Si consideran que sus derechos no han sido atendidos correctamente,
            pueden presentar una reclamación ante la{" "}
            <a
              href="https://www.aepd.es"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agencia Española de Protección de Datos
            </a>
            .
          </p>
        </section>

        <section className="privacy-page__section">
          <h2>Cookies y herramientas de análisis</h2>

          <p>
            WOD Explorer 2.0 utiliza Google Analytics 4, un servicio de análisis
            de Google, para conocer cómo se utiliza la aplicación y obtener
            estadísticas de navegación.
          </p>

          <p>
            Las cookies analíticas identificadas son _ga y las que comienzan por
            _ga_. Se utilizan para distinguir navegadores y mantener información
            de las sesiones.
          </p>

          <p>
            Estas cookies son opcionales y solamente se activan cuando el
            usuario acepta expresamente su utilización.
          </p>

          <p>
            La preferencia del usuario se guarda mediante localStorage,
            utilizando la clave wod-analytics-consent. Este almacenamiento
            permite recordar si se han aceptado o rechazado las cookies
            analíticas.
          </p>

          <p>
            El usuario puede retirar su consentimiento en cualquier momento
            desde la opción "Configurar cookies" del pie de página. Al rechazar
            las cookies y recargar la página, las cookies analíticas
            identificadas dejan de estar almacenadas y no se carga Google
            Analytics.
          </p>

          <p>
            La duración efectiva de las cookies y los tratamientos asociados a
            otros servicios están pendientes de verificación.
          </p>
        </section>
      </div>

      <section
        className="privacy-page__pending"
        aria-labelledby="privacy-pending-title"
      >
        <h2 id="privacy-pending-title">
          Información pendiente de verificación
        </h2>

        <ul>
          <li>
            Verificar las garantías de las transferencias internacionales.
          </li>

          <li>
            Comprobar los plazos de conservación y el borrado completo de
            cuentas.
          </li>
        </ul>
      </section>

      <p className="privacy-page__reviewed">
        Última revisión técnica del borrador: 8 de diciembre de 2026.
      </p>
    </section>
  );
}

export default PrivacyView;
