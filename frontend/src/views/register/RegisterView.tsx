import { useState } from "react";
import { Link } from "react-router-dom";
import { EmailIcon, EyeIcon, LockIcon, UserIcon } from "../login/LoginView";
import type { RegisterViewProps } from "./RegisterView.Types";

function RegisterView({
  username,
  email,
  password,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  error,
  isSubmitting,
  isSuccess,
}: RegisterViewProps) {
  /* Solo presentación: alterna el tipo del campo de contraseña. */
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isLocked = isSubmitting || isSuccess;

  return (
    <section className="login-page login-page--access login-page--register">
      <div className="login-card">
        {/* Encabezado */}
        <div className="login-header">
          <p className="login-eyebrow">Empieza gratis</p>
          <h1>
            Crea tu <span>cuenta.</span>
          </h1>
          <p className="login-description">
            Guarda tus WODs, registra tus marcas y bate tus PR.
          </p>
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
                maxLength={50}
                disabled={isLocked}
                value={username}
                onChange={(event) => onUsernameChange(event.target.value)}
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="email">Correo electrónico</label>

            <div className="login-input">
              <EmailIcon />

              <input
                id="email"
                type="email"
                name="email"
                placeholder="tu@correo.com"
                autoComplete="email"
                required
                maxLength={254}
                disabled={isLocked}
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="password">Contraseña</label>

            <div className="login-input">
              <LockIcon />

              <input
                id="password"
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                placeholder="Mínimo 8 caracteres"
                autoComplete="new-password"
                required
                minLength={8}
                maxLength={72}
                disabled={isLocked}
                value={password}
                onChange={(event) => onPasswordChange(event.target.value)}
                aria-describedby="password-help"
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

            <p id="password-help" className="login-password-help">
              Mínimo 8 caracteres
            </p>
          </div>

          {/* Errores */}
          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          {isSuccess && (
            <p role="status" className="auth-success">
              Cuenta creada. Redirigiendo...
            </p>
          )}

          {/* Botón de registro */}
          <button
            className="login-submit"
            type="submit"
            disabled={isLocked}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta gratis"}
          </button>
        </form>

        {/* Enlace al login */}
        <p className="login-register">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterView;
