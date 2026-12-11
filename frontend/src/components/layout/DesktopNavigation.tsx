import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import NavigationLinks, {
  NavigationIcon,
  RegisterResultMenu,
} from "./NavigationLinks";

import {
  exploreNavigation,
  trainingNavigation,
  type NavigationIconName,
} from "./navigation";

interface DesktopNavigationProps {
  isAuthenticated: boolean;
}

interface LockedNavigationItem {
  label: string;
  icon: NavigationIconName;
}

/* Vista previa de accesos personales para visitantes: llevan a /register,
   sin tocar `navigation.ts`, que es exclusivo de rutas reales. */
const lockedNavigation: readonly LockedNavigationItem[] = [
  { label: "Mis WODs", icon: "document" },
  { label: "Progreso", icon: "progress" },
];

function LockIcon() {
  return (
    <svg
      className="nav-lock-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface NavigationGroupProps {
  id: string;
  label: string;
  children: ReactNode;
}

/* Grupo con etiqueta: la lista queda asociada a su título. */
function NavigationGroup({ id, label, children }: NavigationGroupProps) {
  return (
    <div className="desktop-nav-group" role="group" aria-labelledby={id}>
      <p className="desktop-nav-label" id={id} aria-hidden="true">
        {label}
      </p>

      {children}
    </div>
  );
}

function DesktopNavigation({ isAuthenticated }: DesktopNavigationProps) {
  return (
    <nav className="desktop-navigation" aria-label="Navegación principal">
      {isAuthenticated && <RegisterResultMenu variant="sidebar" />}

      <NavigationGroup id="desktop-nav-explore" label="EXPLORAR">
        <NavigationLinks items={exploreNavigation} listClassName="nav-list" />
      </NavigationGroup>

      <NavigationGroup id="desktop-nav-training" label="TU ENTRENO">
        {isAuthenticated ? (
          <NavigationLinks
            items={trainingNavigation}
            listClassName="nav-list"
          />
        ) : (
          <ul className="nav-list nav-list-locked">
            {lockedNavigation.map((item) => (
              <li key={item.label}>
                <Link
                  to="/register"
                  className="nav-link nav-link-locked"
                  aria-label={`${item.label} (requiere cuenta)`}
                >
                  <NavigationIcon icon={item.icon} />
                  <span>{item.label}</span>
                  <LockIcon />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </NavigationGroup>
    </nav>
  );
}

export default DesktopNavigation;
