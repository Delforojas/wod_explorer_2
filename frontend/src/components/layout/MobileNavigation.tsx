import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import NavigationLinks, { NavigationIcon } from "./NavigationLinks";
import { mobileAuthNavigation, mobilePublicNavigation } from "./navigation";

interface MobileNavigationProps {
  isAuthenticated: boolean;
}

const HIDE_SCROLL_THRESHOLD = 8;
const ALWAYS_VISIBLE_SCROLL_Y = 80;
const END_OF_PAGE_EPSILON_PX = 2;
const NOTICE_TIMEOUT_MS = 4000;

/* Acceso y registro son pantallas completas, sin dock (ver `AppLayout`). */
const NO_DOCK_PATHS: readonly string[] = ["/login", "/register"];

function getActiveIndex(pathname: string): number {
  return mobilePublicNavigation.findIndex((item) =>
    item.to === "/"
      ? pathname === "/"
      : pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
}

/* Rutas en las que cada hueco del dock con sesión se marca activo (0..4;
   el hueco 2 es el botón «+», que no navega). */
const AUTH_ACTIVE_PATHS: readonly (readonly string[])[] = [
  ["/"],
  ["/wods", "/exercises"],
  [],
  ["/my-exercise-results", "/personal-bests", "/history"],
  ["/my-wods", "/create-wod"],
];
const AUTH_ADD_SLOT = 2;

function matchesPath(pathname: string, path: string): boolean {
  return path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);
}

function getAuthActiveSlot(pathname: string): number {
  return AUTH_ACTIVE_PATHS.findIndex((paths) =>
    paths.some((path) => matchesPath(pathname, path)),
  );
}

function isAtEndOfPage(): boolean {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  return window.scrollY >= scrollableHeight - END_OF_PAGE_EPSILON_PX;
}

/**
 * Ocultar al bajar y mostrar al subir: al bajar más de
 * `HIDE_SCROLL_THRESHOLD` se oculta; al subir más de ese umbral se muestra.
 * Siempre visible mientras `scrollY < ALWAYS_VISIBLE_SCROLL_Y`, al final de
 * la página, mientras `pinned` (p. ej. el aviso de Progreso abierto) o con
 * `prefers-reduced-motion`.
 */
function useHideOnScrollDirection(pinned: boolean): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (pinned) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let lastScrollY = window.scrollY;
    let frameId = 0;

    function update() {
      frameId = 0;
      const currentScrollY = window.scrollY;

      if (currentScrollY < ALWAYS_VISIBLE_SCROLL_Y || isAtEndOfPage()) {
        setHidden(false);
        lastScrollY = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY;

      if (delta > HIDE_SCROLL_THRESHOLD) {
        setHidden(true);
        lastScrollY = currentScrollY;
      } else if (delta < -HIDE_SCROLL_THRESHOLD) {
        setHidden(false);
        lastScrollY = currentScrollY;
      }
    }

    function handleScroll() {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, [pinned]);

  return pinned ? false : hidden;
}

function GuestMobileNavigation() {
  const { pathname } = useLocation();
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const activeIndex = getActiveIndex(pathname);
  const hidden = useHideOnScrollDirection(isNoticeOpen);

  useEffect(() => {
    if (!isNoticeOpen) {
      return;
    }

    const timeoutId = window.setTimeout(
      () => setIsNoticeOpen(false),
      NOTICE_TIMEOUT_MS,
    );

    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setIsNoticeOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsNoticeOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNoticeOpen]);

  const classNames = [
    "mobile-navigation",
    "mobile-navigation-integrated",
    "mobile-navigation-guest",
    activeIndex === -1 ? "mobile-navigation-no-active" : "",
    hidden ? "mobile-navigation-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav
      ref={navRef}
      className={classNames}
      style={
        {
          "--dock-active-index": Math.max(activeIndex, 0),
        } as CSSProperties
      }
      aria-label="Navegación móvil"
    >
      <NavigationLinks
        items={mobilePublicNavigation}
        listClassName="mobile-nav-list"
      >
        <li className="mobile-dock-item">
          <button
            type="button"
            className="nav-link mobile-dock-locked"
            aria-label="Progreso (requiere cuenta)"
            aria-expanded={isNoticeOpen}
            aria-controls="mobile-dock-notice"
            onClick={() => setIsNoticeOpen((open) => !open)}
          >
            <NavigationIcon icon="progress" />
            <svg
              className="mobile-dock-lock"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="mobile-dock-label">Progreso</span>
          </button>
        </li>
      </NavigationLinks>

      <NavLink
        to="/login"
        aria-label="Entrar"
        className={({ isActive }) =>
          isActive
            ? "nav-link mobile-dock-enter nav-link-active"
            : "nav-link mobile-dock-enter"
        }
      >
        <NavigationIcon icon="user" />
        <span className="mobile-dock-label">Entrar</span>
      </NavLink>

      <div
        id="mobile-dock-notice"
        className="mobile-dock-notice-region"
        role="status"
        aria-live="polite"
      >
        {isNoticeOpen ? (
          <div className="mobile-dock-notice">
            <p>
              <strong>Tu progreso te espera.</strong> Crea tu cuenta gratis
              para ver tu evolución.
            </p>
            <Link to="/register" onClick={() => setIsNoticeOpen(false)}>
              Crear cuenta <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : null}
      </div>
    </nav>
  );
}

function AuthenticatedMobileNavigation() {
  const { pathname } = useLocation();
  /* El panel guarda la ruta en la que se abrió: al navegar se cierra solo. */
  const [sheetPath, setSheetPath] = useState<string | null>(null);
  const isSheetOpen = sheetPath === pathname;
  const hidden = useHideOnScrollDirection(isSheetOpen);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const activeSlot = getAuthActiveSlot(pathname);

  useEffect(() => {
    if (isSheetOpen) {
      sheetRef.current?.focus();
    } else if (wasOpenRef.current) {
      addButtonRef.current?.focus();
    }

    wasOpenRef.current = isSheetOpen;
  }, [isSheetOpen]);

  useEffect(() => {
    if (!isSheetOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSheetPath(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSheetOpen]);

  function closeSheet() {
    setSheetPath(null);
  }

  function handleSheetKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !sheetRef.current) {
      return;
    }

    const focusable = sheetRef.current.querySelectorAll<HTMLElement>("a, button");

    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement !== last) {
      if (document.activeElement === first || document.activeElement === sheetRef.current) {
        event.preventDefault();
        last.focus();
      }
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const classNames = [
    "mobile-navigation",
    "mobile-navigation-integrated",
    "mobile-navigation-auth",
    activeSlot === -1 ? "mobile-navigation-no-active" : "",
    hidden ? "mobile-navigation-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <nav
        className={classNames}
        style={
          {
            "--dock-active-index": Math.max(activeSlot, 0),
          } as CSSProperties
        }
        aria-label="Navegación móvil"
      >
        <ul className="mobile-nav-list" aria-label="Navegación móvil">
          {mobileAuthNavigation.map((item, index) => {
            const slot = index < AUTH_ADD_SLOT ? index : index + 1;
            const isActive = slot === activeSlot;

            return [
              <li key={item.to} className="mobile-dock-item">
                <Link
                  to={item.to}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "nav-link nav-link-active" : "nav-link"}
                >
                  <NavigationIcon icon={item.icon} />
                  <span className="mobile-dock-label">{item.label}</span>
                </Link>
              </li>,
              index === AUTH_ADD_SLOT - 1 ? (
                <li key="add" className="mobile-dock-item">
                  <button
                    ref={addButtonRef}
                    type="button"
                    className="mobile-dock-add"
                    aria-label="Registrar resultado"
                    aria-haspopup="dialog"
                    aria-expanded={isSheetOpen}
                    onClick={() => setSheetPath(isSheetOpen ? null : pathname)}
                  >
                    <NavigationIcon icon="plus" />
                  </button>
                </li>
              ) : null,
            ];
          })}
        </ul>
      </nav>

      {isSheetOpen ? (
        <div className="mobile-dock-sheet-layer">
          <div
            className="mobile-dock-scrim"
            onClick={closeSheet}
            aria-hidden="true"
          />
          <div
            ref={sheetRef}
            className="mobile-dock-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-dock-sheet-title"
            tabIndex={-1}
            onKeyDown={handleSheetKeyDown}
          >
            <h2 id="mobile-dock-sheet-title">¿Qué quieres registrar?</h2>
            <Link
              className="mobile-dock-sheet-option"
              to="/my-wod-results/new"
              onClick={closeSheet}
            >
              <span className="mobile-dock-sheet-icon" aria-hidden="true">
                <NavigationIcon icon="stopwatch" />
              </span>
              <span>
                <strong>Un WOD</strong>
                <small>Tiempo, rondas o repeticiones</small>
              </span>
            </Link>
            <Link
              className="mobile-dock-sheet-option"
              to="/exercise-results/new"
              onClick={closeSheet}
            >
              <span className="mobile-dock-sheet-icon" aria-hidden="true">
                <NavigationIcon icon="barbell" />
              </span>
              <span>
                <strong>Un ejercicio</strong>
                <small>Carga o marca de un movimiento</small>
              </span>
            </Link>
            <button
              type="button"
              className="mobile-dock-sheet-cancel"
              onClick={closeSheet}
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function MobileNavigation({ isAuthenticated }: MobileNavigationProps) {
  const { pathname } = useLocation();

  /* El dock sobra y tapa los botones principales en estas pantallas. */
  if (NO_DOCK_PATHS.includes(pathname)) {
    return null;
  }

  if (!isAuthenticated) {
    return <GuestMobileNavigation />;
  }

  return <AuthenticatedMobileNavigation />;
}

export default MobileNavigation;
