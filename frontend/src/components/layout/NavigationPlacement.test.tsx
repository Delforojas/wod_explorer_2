import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import MobileNavigation from "./MobileNavigation";
import Navbar from "./Navbar";

const authState = vi.hoisted(() => ({
  isAuthenticated: true,
  username: "Rogue" as string | null,
  signOut: vi.fn(),
}));

vi.mock("../../auth/useAuth", () => ({
  useAuth: () => authState,
}));

function renderNavigation(element: React.ReactElement, pathname = "/"): string {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[pathname]}>{element}</MemoryRouter>,
  );
}

function getLinkMarkup(markup: string, href: string): string {
  const match = markup.match(new RegExp(`<a(?=[^>]*href="${href}")[^>]*>`));

  if (!match) {
    throw new Error(`No se encontró el enlace ${href}.`);
  }

  return match[0];
}

describe("navigation user menu placement", () => {
  beforeEach(() => {
    authState.isAuthenticated = true;
    authState.username = "Rogue";
  });

  it("uses bottom placement for the upper navbar and desktop sidebar", () => {
    const markup = renderNavigation(<Navbar />);

    expect(markup).toContain('class="auth-actions desktop-auth-actions"');
    expect(markup).toContain('data-placement="bottom"');
  });

  it("keeps the lower mobile navigation dock free of account actions", () => {
    const markup = renderNavigation(<MobileNavigation isAuthenticated />);

    expect(markup).not.toContain("mobile-auth-actions");
    expect(markup).not.toContain("user-menu");
    expect(markup).not.toContain("Cerrar sesión");
  });

  it.each(["/login", "/register"])(
    "hides Crear cuenta and Iniciar sesión from the header on %s for guests",
    (pathname) => {
      authState.isAuthenticated = false;
      authState.username = null;

      const markup = renderNavigation(<Navbar />, pathname);

      expect(markup).not.toContain('class="auth-actions desktop-auth-actions"');
      expect(markup).not.toContain("Crear cuenta");
      expect(markup).not.toContain("Iniciar sesión");
      expect(markup).toContain('aria-label="WOD Explorer, inicio"');
    },
  );

  it.each(["/", "/wods", "/exercises"])(
    "keeps Crear cuenta and Iniciar sesión in the header on %s for guests",
    (pathname) => {
      authState.isAuthenticated = false;
      authState.username = null;

      const markup = renderNavigation(<Navbar />, pathname);

      expect(markup).toContain('class="auth-actions desktop-auth-actions"');
      expect(markup).toContain("Crear cuenta");
      expect(markup).toContain("Iniciar sesión");
    },
  );

  it("does not duplicate a Crear cuenta button in the desktop sidebar on /register", () => {
    authState.isAuthenticated = false;
    authState.username = null;

    const markup = renderNavigation(<Navbar />, "/register");

    expect(markup).not.toContain("Crear cuenta");
  });

  it("keeps login visible in the responsive navbar for guests", () => {
    authState.isAuthenticated = false;
    authState.username = null;

    const markup = renderNavigation(<Navbar />);
    const navListMarkup = markup.slice(
      markup.indexOf('<ul class="nav-list"'),
      markup.indexOf("</ul>") + 5,
    );
    const desktopAuthMarkup = markup.slice(
      markup.indexOf('class="auth-actions desktop-auth-actions"'),
    );

    expect(navListMarkup).not.toContain("Entrar");
    expect(desktopAuthMarkup).toContain("Iniciar sesión");
    expect(desktopAuthMarkup).toContain("Crear cuenta");
    expect(desktopAuthMarkup).toContain('aria-label="Iniciar sesión"');
    expect(desktopAuthMarkup).toContain(
      '<span class="auth-label-short" aria-hidden="true">Entrar</span>',
    );
    expect(markup).toContain("navbar-brand-dot");
    expect(markup).not.toContain("user-menu");
  });

  it("previews the locked personal shortcuts in the desktop sidebar for guests", () => {
    authState.isAuthenticated = false;
    authState.username = null;

    const markup = renderNavigation(<Navbar />);

    expect(markup.match(/class="nav-link nav-link-locked"/g)).toHaveLength(2);
    expect(markup.match(/href="\/register"/g)?.length).toBeGreaterThanOrEqual(
      2,
    );
    expect(markup).toContain('aria-label="Mis WODs (requiere cuenta)"');
    expect(markup).toContain('aria-label="Progreso (requiere cuenta)"');
    expect(markup).not.toContain('aria-label="Benchmarks (requiere cuenta)"');
    expect(markup).not.toContain('aria-label="Historial (requiere cuenta)"');
    expect(markup).not.toContain("auth-actions-guest");
    expect(markup).not.toContain("Modo invitado");
  });

  it("groups the sidebar under EXPLORAR and TU ENTRENO and offers Registrar resultado with a session", () => {
    const markup = renderNavigation(<Navbar />);

    expect(markup).toContain(">EXPLORAR</p>");
    expect(markup).toContain(">TU ENTRENO</p>");
    expect(markup).toContain('aria-labelledby="desktop-nav-explore"');
    expect(markup).toContain('aria-labelledby="desktop-nav-training"');
    expect(markup).toMatch(
      /<button[^>]*aria-haspopup="menu"[^>]*aria-expanded="false"[^>]*>.*Registrar resultado<\/button>/,
    );
    expect(markup).not.toContain("desktop-nav-divider");
    expect(markup).not.toContain("navbar-guest-note");

    const order = [
      "Registrar resultado",
      ">EXPLORAR<",
      "Inicio",
      ">TU ENTRENO<",
      "Mis WODs",
      "Progreso",
    ].map((text) => markup.indexOf(text));

    expect(order).toEqual([...order].sort((first, second) => first - second));
    expect(order).not.toContain(-1);
  });

  it("shows the labels, the guest note and no register button or divider for guests", () => {
    authState.isAuthenticated = false;
    authState.username = null;

    const markup = renderNavigation(<Navbar />);

    expect(markup).toContain(">EXPLORAR</p>");
    expect(markup).toContain(">TU ENTRENO</p>");
    expect(markup).toContain("Guarda tus resultados y tus PR. Gratis.");
    expect(markup).toContain("Crear cuenta");
    expect(markup).toContain("Iniciar sesión");
    expect(markup).toContain("(requiere cuenta)");
    expect(markup).not.toContain("desktop-nav-divider");
    expect(markup).not.toContain("sidebar-register");
  });

  it("hides the guest note on /login and /register", () => {
    authState.isAuthenticated = false;
    authState.username = null;

    expect(renderNavigation(<Navbar />, "/login")).not.toContain(
      "navbar-guest-note",
    );
  });

  it("keeps the authenticated sidebar free of locked shortcuts and guest mode", () => {
    const markup = renderNavigation(<Navbar />);

    expect(markup).not.toContain("nav-link-locked");
    expect(markup).not.toContain("auth-actions-guest");
    expect(markup).not.toContain("Modo invitado");
  });

  it("offers a single Progreso entry that leads to Diario", () => {
    const desktopMarkup = renderNavigation(<Navbar />);
    const mobileMarkup = renderNavigation(<MobileNavigation isAuthenticated />);

    expect(desktopMarkup).toContain('href="/history"');
    expect(desktopMarkup).toContain(">Progreso</span>");
    expect(desktopMarkup).not.toContain(">Benchmarks</span>");
    expect(desktopMarkup).not.toContain(">Historial</span>");
    expect(mobileMarkup).toContain('href="/history"');
    expect(mobileMarkup).toContain(">Progreso</span>");
    expect(mobileMarkup).not.toContain("Benchmarks");
  });

  it.each(["/history", "/my-exercise-results", "/personal-bests"])(
    "marks Progreso active in the sidebar and dock on %s",
    (pathname) => {
      const desktopLink = getLinkMarkup(
        renderNavigation(<Navbar />, pathname),
        "/history",
      );
      const mobileLink = getLinkMarkup(
        renderNavigation(<MobileNavigation isAuthenticated />, pathname),
        "/history",
      );

      expect(desktopLink).toContain("nav-link-active");
      expect(desktopLink).toContain('aria-current="page"');
      expect(mobileLink).toContain("nav-link-active");
    },
  );

  it("does not mark Progreso active on unrelated routes", () => {
    const link = getLinkMarkup(
      renderNavigation(<Navbar />, "/wods"),
      "/history",
    );

    expect(link).not.toContain("nav-link-active");
    expect(link).not.toContain("aria-current");
  });

  it("shows the three public destinations, a locked Progreso tab and a separate Entrar for guests", () => {
    const markup = renderNavigation(
      <MobileNavigation isAuthenticated={false} />,
    );
    const listMarkup = markup.slice(
      markup.indexOf('<ul class="mobile-nav-list"'),
      markup.indexOf("</ul>") + 5,
    );

    expect(listMarkup.match(/class="mobile-dock-item"/g)).toHaveLength(4);
    expect(listMarkup.match(/<a[^>]*href=/g)).toHaveLength(3);
    expect(markup.indexOf('href="/"')).toBeLessThan(
      markup.indexOf('href="/exercises"'),
    );
    expect(listMarkup).toContain('aria-label="Inicio"');
    expect(listMarkup).toContain('href="/exercises"');
    expect(listMarkup).toContain('href="/wods"');
    expect(listMarkup).toContain('aria-label="Progreso (requiere cuenta)"');
    expect(listMarkup).toMatch(/<button[^>]*type="button"/);
    expect(listMarkup).not.toContain('href="/login"');
    expect(markup.indexOf('href="/login"')).toBeGreaterThan(
      markup.indexOf("</ul>"),
    );
    expect(markup).toContain('aria-label="Entrar"');
    expect(markup).not.toContain('href="/my-wods"');
    expect(markup).not.toContain('href="/history"');
  });

  it("slides the guest pill to the active tab and hides it without an active tab", () => {
    const exercises = renderNavigation(
      <MobileNavigation isAuthenticated={false} />,
      "/exercises",
    );
    const wods = renderNavigation(
      <MobileNavigation isAuthenticated={false} />,
      "/wods/12",
    );
    const unrelated = renderNavigation(
      <MobileNavigation isAuthenticated={false} />,
      "/about",
    );

    expect(exercises).toContain("--dock-active-index:1");
    expect(wods).toContain("--dock-active-index:2");
    expect(exercises).not.toContain("mobile-navigation-no-active");
    expect(unrelated).toContain("mobile-navigation-no-active");
  });

  it("keeps the registration notice closed until Progreso is pressed", () => {
    const markup = renderNavigation(
      <MobileNavigation isAuthenticated={false} />,
    );

    expect(markup).toContain('aria-expanded="false"');
    expect(markup).toContain('id="mobile-dock-notice"');
    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-live="polite"');
    expect(markup).not.toContain("Tu progreso te espera.");
    expect(markup).not.toContain('href="/register"');
  });

  it("does not add the guest-only tabs to the authenticated dock", () => {
    const markup = renderNavigation(<MobileNavigation isAuthenticated />);

    expect(markup).not.toContain("mobile-navigation-guest");
    expect(markup).not.toContain("Progreso (requiere cuenta)");
    expect(markup).not.toContain('aria-label="Entrar"');
  });

  it.each(["/login", "/register"])(
    "does not render the dock on %s",
    (pathname) => {
      const guest = renderNavigation(
        <MobileNavigation isAuthenticated={false} />,
        pathname,
      );
      const authenticated = renderNavigation(
        <MobileNavigation isAuthenticated />,
        pathname,
      );

      for (const markup of [guest, authenticated]) {
        expect(markup).toBe("");
        expect(markup).not.toContain('aria-label="Navegación móvil"');
        expect(markup).not.toContain("Entrar");
      }
    },
  );

  it.each(["/", "/exercises", "/wods", "/login-help"])(
    "keeps rendering the dock on %s",
    (pathname) => {
      const guest = renderNavigation(
        <MobileNavigation isAuthenticated={false} />,
        pathname,
      );
      const authenticated = renderNavigation(
        <MobileNavigation isAuthenticated />,
        pathname,
      );

      expect(guest).toContain('aria-label="Navegación móvil"');
      expect(guest).toContain('aria-label="Entrar"');
      expect(authenticated).toContain('aria-label="Navegación móvil"');
    },
  );

  it("shows the four destinations and the register button after authentication", () => {
    const markup = renderNavigation(<MobileNavigation isAuthenticated />);

    expect(markup).toContain('href="/"');
    expect(markup).toContain('href="/wods"');
    expect(markup).toContain('href="/history"');
    expect(markup).toContain('href="/my-wods"');
    expect(markup).toContain('aria-label="Registrar resultado"');
    expect(markup).not.toContain('href="/login"');
    expect(markup).not.toContain('href="/my-exercise-results"');
  });

  it("marks Inicio active only for the exact root pathname", () => {
    const rootMarkup = renderNavigation(
      <MobileNavigation isAuthenticated />,
      "/",
    );
    const exercisesMarkup = renderNavigation(
      <MobileNavigation isAuthenticated />,
      "/exercises",
    );

    expect(getLinkMarkup(rootMarkup, "/")).toContain("nav-link-active");
    expect(getLinkMarkup(exercisesMarkup, "/")).not.toContain(
      "nav-link-active",
    );
  });

  it("keeps Inicio first in the desktop sidebar", () => {
    const markup = renderNavigation(<Navbar />);

    expect(markup.indexOf('href="/"')).toBeLessThan(
      markup.indexOf('href="/exercises"'),
    );
  });
});
