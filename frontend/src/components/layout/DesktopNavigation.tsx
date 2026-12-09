import { Link } from "react-router-dom";
import NavigationLinks, { NavigationIcon } from "./NavigationLinks";

import {
  mobilePrimaryNavigation,
  publicNavigation,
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
  { label: "Benchmarks", icon: "trophy" },
  { label: "Historial", icon: "clock" },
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

function DesktopNavigation({ isAuthenticated }: DesktopNavigationProps) {
  if (isAuthenticated) {
    return (
      <nav className="desktop-navigation" aria-label="Navegación principal">
        <NavigationLinks
          items={mobilePrimaryNavigation}
          listClassName="nav-list"
        />
      </nav>
    );
  }

  return (
    <nav className="desktop-navigation" aria-label="Navegación principal">
      <NavigationLinks items={publicNavigation} listClassName="nav-list" />

      <hr className="desktop-nav-divider" />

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
    </nav>
  );
}

export default DesktopNavigation;
