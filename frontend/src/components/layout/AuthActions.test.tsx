import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AuthActions from "./AuthActions";

function renderAuthActions(
  isAuthenticated: boolean,
  username: string | null = null,
): string {
  return renderToStaticMarkup(
    <MemoryRouter>
      <AuthActions
        isAuthenticated={isAuthenticated}
        username={username}
        onLogout={() => undefined}
        placement="bottom"
      />
    </MemoryRouter>,
  );
}

describe("AuthActions", () => {
  it("keeps the login action for visitors without rendering the account menu", () => {
    const markup = renderAuthActions(false);

    expect(markup).toContain("Iniciar sesión");
    expect(markup).toContain("Crear cuenta");
    expect(markup).not.toContain("auth-actions-guest");
    expect(markup).not.toContain("Modo invitado");
    expect(markup).toMatch(
      /<a class="auth-actions-register" href="\/register"[^>]*>Crear cuenta<\/a>/,
    );
    expect(markup.indexOf("Crear cuenta")).toBeLessThan(
      markup.indexOf("Iniciar sesión"),
    );
    expect(markup).toContain('aria-label="Iniciar sesión"');
    expect(markup).toContain(
      '<span class="auth-label-short" aria-hidden="true">Entrar</span>',
    );
    expect(markup).toMatch(
      /<span class="auth-label-long">Iniciar sesión<\/span>/,
    );
    expect(markup).not.toContain("user-menu");
    expect(markup).not.toContain("Cerrar sesión");
  });

  it("renders the authenticated account trigger closed with an accessible name", () => {
    const markup = renderAuthActions(true, "Rogue");

    expect(markup).toContain('aria-label="Mi cuenta de Rogue"');
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).toMatch(/aria-controls="[^"]+"/);
    expect(markup).toContain("Mi cuenta");
    expect(markup).toContain('<span class="user-menu-avatar">R</span>');
    expect(markup).not.toContain("Crear cuenta");
    expect(markup).toContain('data-placement="bottom"');
    expect(markup).not.toContain("Opciones de cuenta");
    expect(markup).not.toContain("Iniciar sesión");
    expect(markup).not.toContain("auth-label-short");
    expect(markup).not.toContain("auth-actions-guest");
    expect(markup).not.toContain("Modo invitado");
  });

  it("shows the username above Mi cuenta only when there is a username", () => {
    const withName = renderAuthActions(true, "Rogue");
    const withoutName = renderAuthActions(true, null);

    expect(withName).toContain('<span class="user-menu-name">Rogue</span>');
    expect(withName).toContain(
      '<span class="user-menu-label">Mi cuenta</span>',
    );
    expect(withName.indexOf("user-menu-name")).toBeLessThan(
      withName.indexOf("user-menu-label"),
    );
    expect(withoutName).not.toContain("user-menu-name");
    expect(withoutName).toContain(
      '<span class="user-menu-label">Mi cuenta</span>',
    );
  });

  it("shows the user icon instead of an empty initial without a username", () => {
    const markup = renderAuthActions(true, null);

    expect(markup).toContain('aria-label="Mi cuenta"');
    expect(markup).toMatch(/<span class="user-menu-avatar"><svg/);
    expect(markup).not.toContain('<span class="user-menu-avatar"></span>');
  });
});
