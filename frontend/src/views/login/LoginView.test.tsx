import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import LoginView from "./LoginView";

interface RenderOptions {
  error?: string | null;
  isSuccess?: boolean;
}

function renderLoginView({
  error = null,
  isSuccess = false,
}: RenderOptions = {}): string {
  return renderToStaticMarkup(
    <MemoryRouter>
      <LoginView
        username="Rogue"
        password="secret"
        onUsernameChange={vi.fn()}
        onPasswordChange={vi.fn()}
        onSubmit={vi.fn()}
        onGoogleLogin={vi.fn()}
        error={error}
        isSubmitting={false}
        isSuccess={isSuccess}
      />
    </MemoryRouter>,
  );
}

describe("LoginView", () => {
  it("shows the recovery hint as text between the password label and the submit action", () => {
    const markup = renderLoginView();

    expect(markup).toContain("¿La olvidaste?");
    expect(markup).toContain("Pronto");
    expect(markup).not.toContain("Próximamente");
    expect(markup).not.toMatch(/<button[^>]*login-forgot/);
    expect(markup.indexOf("¿La olvidaste?")).toBeGreaterThan(
      markup.indexOf('for="password"'),
    );
    expect(markup.indexOf("¿La olvidaste?")).toBeLessThan(
      markup.indexOf('class="login-submit"'),
    );
  });

  it("renders the heading with the orange accent and no logo circle", () => {
    const markup = renderLoginView();

    expect(markup).toMatch(/<h1>Vuelve a <span>entrenar\.<\/span><\/h1>/);
    expect(markup).toContain("Bienvenido de nuevo");
    expect(markup).not.toContain("login-logo");
    expect(markup).toContain("login-page--access");
  });

  it("keeps the username and password fields with their autocomplete", () => {
    const markup = renderLoginView();

    expect(markup).toMatch(
      /<input id="username"[^>]*autoComplete="username"[^>]*required=""/,
    );
    expect(markup).toMatch(
      /<input id="password" type="password"[^>]*autoComplete="current-password"[^>]*required=""/,
    );
    expect(markup).toContain('for="username"');
    expect(markup).toContain('for="password"');
  });

  it("offers an accessible show-password toggle", () => {
    const markup = renderLoginView();

    expect(markup).toMatch(
      /<button[^>]*aria-label="Mostrar contraseña"[^>]*aria-pressed="false"/,
    );
  });

  it("places Google before the form and links to the registration", () => {
    const markup = renderLoginView();

    expect(markup).toContain("Continuar con Google");
    expect(markup.indexOf("Continuar con Google")).toBeLessThan(
      markup.indexOf("<form"),
    );
    expect(markup).toContain('href="/register"');
  });

  it("announces errors with role alert and success with role status", () => {
    const failed = renderLoginView({ error: "Credenciales incorrectas" });
    const succeeded = renderLoginView({ isSuccess: true });

    expect(failed).toMatch(/role="alert"[^>]*>Credenciales incorrectas</);
    expect(failed).not.toContain('role="status"');
    expect(succeeded).toMatch(/role="status"[^>]*>Sesión iniciada/);
    expect(succeeded).not.toContain('role="alert"');
  });
});
