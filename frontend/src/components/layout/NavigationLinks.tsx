import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import type { NavigationIconName, NavigationItem } from "./navigation";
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

function NavigationLinks({
  items,
  listClassName = "nav-list",
  onNavigate,
  withTextRoll = false,
  children,
}: NavigationLinksProps) {
  const isMobileDock = listClassName.split(/\s+/).includes("mobile-nav-list");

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
          <NavLink
            to={item.to}
            end={item.to === "/"}
            onClick={onNavigate}
            aria-label={withTextRoll || isMobileDock ? item.label : undefined}
            className={({ isActive }) =>
              isActive ? "nav-link nav-link-active" : "nav-link"
            }
          >
            <NavigationIcon icon={item.icon} />

            {withTextRoll ? (
              <TextRoll label={item.label} />
            ) : (
              <span className={isMobileDock ? "mobile-dock-label" : undefined}>
                {item.label}
              </span>
            )}
          </NavLink>
        </li>
      ))}
      {children}
    </ul>
  );
}

export default NavigationLinks;
