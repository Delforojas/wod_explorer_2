import { Link } from "react-router-dom";

const LINKEDIN_URL = "https://www.linkedin.com/in/delfinrojas/";
const GITHUB_URL = "https://github.com/Delforojas";
const PORTFOLIO_URL = "https://delforojas.es";
const EMAIL = "delfinrojasespina@email.com";

interface SocialLink {
  label: string;
  href: string;
  ariaLabel: string;
  icon: string;
  external: boolean;
}

/* Las cuatro redes, siempre en este orden y en todas las copias. */
const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LINKEDIN",
    href: LINKEDIN_URL,
    ariaLabel: "LinkedIn de Delfín Rojas",
    icon: "/icons/linkedin.svg",
    external: true,
  },
  {
    label: "GITHUB",
    href: GITHUB_URL,
    ariaLabel: "GitHub de Delfín Rojas",
    icon: "/icons/github.svg",
    external: true,
  },
  {
    label: "PORTFOLIO",
    href: PORTFOLIO_URL,
    ariaLabel: "Portfolio de Delfín Rojas",
    icon: "/icons/glove.ico",
    external: true,
  },
  {
    label: "CONTACTO",
    href: `mailto:${EMAIL}`,
    ariaLabel: "Enviar email a Delfín Rojas",
    icon: "/icons/mail.svg",
    external: false,
  },
];

/* Copias idénticas del grupo para el bucle sin saltos (-25 % = una copia).
   Solo la primera es accesible. */
const MARQUEE_COPIES = [0, 1, 2, 3];

interface FooterProps {
  isAuthenticated: boolean;
}

function CookieIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-4-4 1 1 0 0 0-1-1Z" />
      <path d="M8.5 11.5h.01M12 16h.01M15.5 13.5h.01M9 15.5h.01" />
    </svg>
  );
}

function Footer({ isAuthenticated }: FooterProps) {
  function openCookiePreferences() {
    window.dispatchEvent(new Event("wod:open-cookie-preferences"));
  }

  return (
    <footer
      className={`site-footer delfo-footer ${
        isAuthenticated ? "delfo-footer--authenticated" : ""
      }`}
    >
      {/* BANDA DE REDES */}

      <nav className="delfo-footer__band" aria-label="Redes de Delfín Rojas">
        <div className="delfo-footer__band-track">
          {MARQUEE_COPIES.map((copy) => {
            const isPrimary = copy === 0;

            return (
              <div
                className="delfo-footer__band-group"
                key={copy}
                aria-hidden={isPrimary ? undefined : true}
              >
                {SOCIAL_LINKS.map((link) => (
                  <span className="delfo-footer__band-item" key={link.label}>
                    <a
                      href={link.href}
                      aria-label={link.ariaLabel}
                      tabIndex={isPrimary ? undefined : -1}
                      {...(link.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      <span className="delfo-footer__social-box">
                        <img
                          src={link.icon}
                          alt=""
                          className="delfo-footer__social-icon"
                        />
                      </span>
                      <span className="delfo-footer__social-label">
                        {link.label}
                      </span>
                    </a>

                    <span
                      className="delfo-footer__band-dot"
                      aria-hidden="true"
                    />
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </nav>

      {/* MARCA, LEMA Y ENLACES LEGALES */}

      <div className="delfo-footer__body">
        <div className="delfo-footer__brand">
          <p className="delfo-footer__name">
            WOD<span>·</span>EXPLORER
          </p>

          <p className="delfo-footer__tagline">
            Entrena. Registra. <span>Supérate.</span>
          </p>

          <p className="delfo-footer__description">
            WODs, ejercicios y tu progreso de CrossFit e Hyrox en un solo sitio.
          </p>
        </div>

        <nav
          className="delfo-footer__information"
          aria-label="Información de WOD Explorer"
        >
          <Link to="/about">Sobre WOD Explorer</Link>
          <Link to="/privacy">Privacidad</Link>
          <Link to="/legal">Aviso legal</Link>
        </nav>
      </div>

      {/* BARRA INFERIOR */}

      <div className="delfo-footer__bottom">
        <p className="delfo-footer__copyright">© 2026 DELFO</p>

        <button
          type="button"
          className="delfo-footer__cookies"
          onClick={openCookiePreferences}
        >
          <CookieIcon />
          Configurar cookies
        </button>
      </div>
    </footer>
  );
}

export default Footer;
