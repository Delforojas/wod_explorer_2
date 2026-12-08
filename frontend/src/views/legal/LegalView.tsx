import { Link } from "react-router-dom";

function LegalView() {
  return (
    <section className="legal-page" aria-labelledby="legal-title">
      <header className="legal-page__header">
        <p className="legal-page__eyebrow">WOD Explorer 2.0</p>
        <h1 id="legal-title">Aviso legal</h1>
        <p>
          En este aviso legal se identifica al responsable de WOD Explorer 2.0 y
          se proporciona información sobre la finalidad del sitio web, sus
          condiciones de utilización y los contenidos publicados.
        </p>
      </header>

      <section className="legal-page__section">
        <h2>Información del titular</h2>

        <p>
          WOD Explorer 2.0 es un proyecto desarrollado y gestionado por Delfín
          Rojas, como persona física.
        </p>

        <p>
          Sitio web: <a href="https://wodexplorer.es">wodexplorer.es</a>
        </p>

        <p>
          Contacto: <a href="mailto:delfoking@gmail.com">delfoking@gmail.com</a>
        </p>
      </section>

      <div className="legal-page__sections">
        <section className="legal-page__section">
          <h2>Objeto del sitio</h2>

          <p>
            WOD Explorer 2.0 es una aplicación web orientada a la consulta de
            ejercicios y entrenamientos funcionales.
          </p>

          <p>
            La plataforma permite crear entrenamientos personales, registrar
            resultados y consultar el historial de actividad y las mejores
            marcas.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Información del titular</h2>
          <p>
            La identidad, el domicilio, el medio de contacto legal y, si
            corresponde, la identificación fiscal o registral del titular no han
            sido confirmados para este aviso. Deben validarse antes de presentar
            este texto como definitivo.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Uso del sitio</h2>
          <p>
            El acceso a las funcionalidades públicas y a las cuentas debe
            realizarse conforme a la normativa aplicable y sin intentar acceder
            a recursos de otros usuarios. Los WODs personales y los resultados
            se tratan como recursos privados de su propietario autenticado.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Marcas y contenidos de terceros</h2>

          <p>
            WOD Explorer 2.0 utiliza terminología relacionada con el
            entrenamiento funcional, incluyendo términos como WOD y CrossFit,
            con finalidad descriptiva.
          </p>

          <p>
            WOD Explorer 2.0 es un proyecto independiente y no mantiene ninguna
            relación oficial de afiliación, patrocinio o representación con
            CrossFit, LLC.
          </p>

          <p>
            Las marcas y denominaciones de terceros pertenecen a sus respectivos
            titulares.
          </p>
        </section>
      </div>

      <section className="legal-page__section">
        <h2>Naturaleza y financiación del proyecto</h2>

        <p>
          WOD Explorer 2.0 es un proyecto personal de desarrollo de software,
          ofrecido gratuitamente a sus usuarios.
        </p>

        <p>
          Actualmente, la aplicación no ofrece servicios de pago, suscripciones
          ni publicidad o patrocinios remunerados.
        </p>

        <p>
          En el futuro, el proyecto podría incorporar colaboraciones
          comerciales, publicidad o patrocinios. En ese caso, se actualizará
          este aviso legal y la información aplicable conforme a la normativa
          vigente.
        </p>
      </section>

      <section
        className="legal-page__privacy"
        aria-labelledby="legal-privacy-title"
      >
        <h2 id="legal-privacy-title">Protección de datos</h2>
        <p>
          WOD Explorer 2.0 trata datos personales para gestionar las cuentas de
          usuario, permitir el acceso a la aplicación y ofrecer funcionalidades
          de seguimiento de entrenamientos.
        </p>

        <p>
          La información sobre el tratamiento de datos, las finalidades, los
          proveedores tecnológicos y los derechos de los usuarios puede
          consultarse en nuestra Política de privacidad.
        </p>

        <Link to="/privacy">Consultar Política de privacidad</Link>
      </section>

      <p className="legal-page__reviewed">
        Última revisión: 8 de diciembre de 2026.
      </p>
    </section>
  );
}

export default LegalView;
