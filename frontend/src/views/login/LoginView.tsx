import { useState } from "react";
import { Link } from "react-router-dom";
import type { LoginViewProps } from "./LoginView.Types";

export function UserIcon() {
  return (
    <svg
      className="login-field-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg
      className="login-field-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {crossed ? <path d="M4 4l16 16" /> : null}
    </svg>
  );
}

export function EmailIcon() {
  return (
    <svg
      className="login-field-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function LoginView({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
  onGoogleLogin,
  error,
  isSubmitting,
  isSuccess,
}: LoginViewProps) {
  /* Solo presentación: alterna el tipo del campo de contraseña. */
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isLocked = isSubmitting || isSuccess;

  return (
    <section className="login-page login-page--access">
      <div className="login-card">
        {/* Encabezado */}
        <div className="login-header">
          <p className="login-eyebrow">Bienvenido de nuevo</p>
          <h1>
            Vuelve a <span>entrenar.</span>
          </h1>
          <p className="login-description">
            Tus WODs, tus marcas y tus PR te esperan.
          </p>
        </div>

        {/* Google OAuth */}
        <button
          className="login-google"
          type="button"
          onClick={onGoogleLogin}
          disabled={isLocked}
        >
          <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.89 46.98 24.55z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.91 23.91 0 0 0 0 24c0 3.87.93 7.51 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
          Continuar con Google
        </button>

        {/* Separador */}
        <div className="login-divider">
          <span>o con tu usuario</span>
        </div>

        {/* Formulario */}
        <form className="login-form" onSubmit={onSubmit}>
          <div className="login-field">
            <label htmlFor="username">Usuario</label>

            <div className="login-input">
              <UserIcon />

              <input
                id="username"
                type="text"
                name="username"
                placeholder="Tu nombre de usuario"
                autoComplete="username"
                required
                disabled={isLocked}
                value={username}
                onChange={(event) => onUsernameChange(event.target.value)}
              />
            </div>
          </div>

          <div className="login-field">
            <div className="login-label-row">
              <label htmlFor="password">Contraseña</label>

              <span className="login-forgot">
                ¿La olvidaste? <span>Pronto</span>
              </span>
            </div>

            <div className="login-input">
              <LockIcon />

              <input
                id="password"
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                placeholder="Tu contraseña"
                autoComplete="current-password"
                required
                disabled={isLocked}
                value={password}
                onChange={(event) => onPasswordChange(event.target.value)}
              />

              <button
                className="login-password-toggle"
                type="button"
                aria-label={
                  isPasswordVisible
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
                }
                aria-pressed={isPasswordVisible}
                onClick={() => setIsPasswordVisible((visible) => !visible)}
              >
                <EyeIcon crossed={isPasswordVisible} />
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          {isSuccess && (
            <p role="status" className="auth-success">
              Sesión iniciada. Redirigiendo...
            </p>
          )}

          <button
            className="login-submit"
            type="submit"
            disabled={isLocked}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        {/* Registro */}
        <p className="login-register">
          ¿Aún no tienes cuenta? <Link to="/register">Regístrate gratis</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginView;
