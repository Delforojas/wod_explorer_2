import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  progressNavigation,
  type NavigationIconName,
  type NavigationItem,
} from "./navigation";
import TextRoll from "./TextRoll";

interface NavigationLinksProps {
  items: readonly NavigationItem[];
  listClassName?: string;
  onNavigate?: () => void;
  withTextRoll?: boolean;
  /** Elementos `<li>` adicionales al final de la lista (p. ej. el dock móvil). */
  children?: ReactNode;
}

export function NavigationIcon({ icon }: { icon: NavigationIconName }) {
  const paths: Record<NavigationIconName, string> = {
    activity: "M3 12h3l2-6 4 12 2-6h7",
    barbell: "M4 9v6m3-8v10m3-5h4m3-5v10m3-8v6",
    clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    document: "M7 3h7l4 4v14H7V3Zm7 0v5h5",
    home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V10Z",
    plus: "M12 5v14m-7-7h14",
    progress: "M3 17l6-6 4 4 8-8m-6 0h6v6",
    search: "m21 21-4.3-4.3M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z",
    stopwatch:
      "M10 2h4m-2 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 3v5l3 2",
    trophy:
      "M8 4h8v5a4 4 0 0 1-8 0V4Zm-3 2H3v2a4 4 0 0 0 4 4m10-6h2v2a4 4 0 0 1-4 4m-6 4v3m-3 2h12",
    user: "M20 21a8 8 0 0 0-16 0m12-12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  };

  return (
    <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={paths[icon]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function matchesAnyPath(pathname: string, paths: readonly string[]): boolean {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

function NavigationItemContent({
  item,
  isMobileDock,
  withTextRoll,
}: {
  item: NavigationItem;
  isMobileDock: boolean;
  withTextRoll: boolean;
}) {
  return (
    <>
      <NavigationIcon icon={item.icon} />

      {withTextRoll ? (
        <TextRoll label={item.label} />
      ) : (
        <span className={isMobileDock ? "mobile-dock-label" : undefined}>
          {item.label}
        </span>
      )}
    </>
  );
}

function NavigationLinks({
  items,
  listClassName = "nav-list",
  onNavigate,
  withTextRoll = false,
  children,
}: NavigationLinksProps) {
  const isMobileDock = listClassName.split(/\s+/).includes("mobile-nav-list");
  const { pathname } = useLocation();

  return (
    <ul
      className={listClassName}
      aria-label={isMobileDock ? "Navegación móvil" : undefined}
    >
      {items.map((item) => (
        <li
          key={item.to}
          className={isMobileDock ? "mobile-dock-item" : undefined}
        >
          {item.activePaths ? (
            <Link
              to={item.to}
              onClick={onNavigate}
              aria-label={withTextRoll || isMobileDock ? item.label : undefined}
              aria-current={
                matchesAnyPath(pathname, item.activePaths) ? "page" : undefined
              }
              className={
                matchesAnyPath(pathname, item.activePaths)
                  ? "nav-link nav-link-active"
                  : "nav-link"
              }
            >
              <NavigationItemContent
                item={item}
                isMobileDock={isMobileDock}
                withTextRoll={withTextRoll}
              />
            </Link>
          ) : (
            <NavLink
              to={item.to}
              end={item.to === "/"}
              onClick={onNavigate}
              aria-label={withTextRoll || isMobileDock ? item.label : undefined}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              <NavigationItemContent
                item={item}
                isMobileDock={isMobileDock}
                withTextRoll={withTextRoll}
              />
            </NavLink>
          )}
        </li>
      ))}
      {children}
    </ul>
  );
}

/* ========================================
   CABECERA COMÚN DE PROGRESO
   Misma cabecera, «+ Registrar» y pestañas en Diario, Récords y Benchmarks.
   ======================================== */

const registerOptions = {
  /* Cabecera de Progreso: opciones de siempre. */
  progress: [
    { label: "Resultado de WOD", to: "/my-wod-results/new" },
    { label: "Marca de ejercicio", to: "/exercise-results/new" },
  ],
  /* Barra lateral: mismas opciones que el «+» del dock móvil. */
  sidebar: [
    { label: "Un WOD", to: "/my-wod-results/new" },
    { label: "Un ejercicio", to: "/exercise-results/new" },
  ],
} as const;

export type RegisterResultMenuVariant = keyof typeof registerOptions;

/* Menú «¿WOD o ejercicio?»: lo usan la cabecera de Progreso y la barra
   lateral de escritorio. */
export function RegisterResultMenu({
  variant,
}: {
  variant: RegisterResultMenuVariant;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstOptionRef = useRef<HTMLAnchorElement>(null);
  const generatedMenuId = useId();

  const isSidebar = variant === "sidebar";
  const prefix = isSidebar ? "sidebar-register" : "progress-register";
  const menuId = isSidebar ? generatedMenuId : "progress-register-menu";

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    firstOptionRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <div className={prefix} ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`${prefix}-button`}
        aria-haspopup={isSidebar ? "menu" : undefined}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {isSidebar ? (
          <>
            <NavigationIcon icon="plus" />
            Registrar resultado
          </>
        ) : (
          "+ Registrar"
        )}
      </button>

      {menuOpen && (
        <ul
          id={menuId}
          className={`${prefix}-menu`}
          role={isSidebar ? "menu" : undefined}
          aria-label={isSidebar ? "Registrar resultado" : undefined}
        >
          {registerOptions[variant].map((option, index) => (
            <li key={option.to} role={isSidebar ? "none" : undefined}>
              <Link
                ref={index === 0 ? firstOptionRef : undefined}
                to={option.to}
                role={isSidebar ? "menuitem" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ProgressHeader({ description }: { description: string }) {
  return (
    <>
      <header className="progress-header">
        <div className="progress-heading">
          <p className="progress-eyebrow">Tu progreso</p>
          <h1>
            Tu <span>progreso.</span>
          </h1>
          <p className="progress-description">{description}</p>
        </div>

        <RegisterResultMenu variant="progress" />
      </header>

      <nav className="progress-tabs" aria-label="Secciones de Progreso">
        {progressNavigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "progress-tab progress-tab-active" : "progress-tab"
            }
          >
            <NavigationIcon icon={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default NavigationLinks;
