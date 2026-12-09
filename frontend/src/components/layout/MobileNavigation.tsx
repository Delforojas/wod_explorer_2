import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import NavigationLinks, { NavigationIcon } from "./NavigationLinks";
import {
  mobilePrimaryNavigation,
  mobilePublicNavigation,
} from "./navigation";

interface MobileNavigationProps {
  isAuthenticated: boolean;
}

const HIDE_SCROLL_THRESHOLD = 8;
const ALWAYS_VISIBLE_SCROLL_Y = 80;
const END_OF_PAGE_EPSILON_PX = 2;
const NOTICE_TIMEOUT_MS = 4000;

function getActiveIndex(pathname: string): number {
  return mobilePublicNavigation.findIndex((item) =>
    item.to === "/"
      ? pathname === "/"
      : pathname === item.to || pathname.startsWith(`${item.to}/`),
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
  const hidden = useHideOnScrollDirection(false);

  return (
    <nav
      className={`mobile-navigation mobile-navigation-integrated mobile-navigation-items-${mobilePrimaryNavigation.length}${hidden ? " mobile-navigation-hidden" : ""}`}
      aria-label="Navegación móvil"
    >
      <NavigationLinks
        items={mobilePrimaryNavigation}
        listClassName="mobile-nav-list"
      />
    </nav>
  );
}

function MobileNavigation({ isAuthenticated }: MobileNavigationProps) {
  if (!isAuthenticated) {
    return <GuestMobileNavigation />;
  }

  return <AuthenticatedMobileNavigation />;
}

export default MobileNavigation;
