import { NavLink, useLocation, useNavigate } from "react-router-dom";
import AuthActions from "./AuthActions";
import DesktopNavigation from "./DesktopNavigation";
import { useAuth } from "../../auth/useAuth";

/* Acceso (/login) y registro (/register) son pantallas completas sin
   cabecera cargada: solo el logo, sin «Crear cuenta»/«Iniciar sesión». */
const NO_AUTH_ACTIONS_PATHS: readonly string[] = ["/login", "/register"];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, username, signOut } = useAuth();

  return (
    <header className="site-navbar">
      <div className="navbar-header">
        <NavLink
          className="navbar-brand"
          to="/"
          aria-label="WOD Explorer, inicio"
        >
          WOD
          <span className="navbar-brand-dot" aria-hidden="true">
            ·
          </span>
          EXPLORER
        </NavLink>

        <DesktopNavigation isAuthenticated={isAuthenticated} />

        <div className="navbar-actions">
          {isAuthenticated ||
          !NO_AUTH_ACTIONS_PATHS.includes(location.pathname) ? (
            <>
              {!isAuthenticated && (
                <p className="navbar-guest-note">
                  Guarda tus resultados y tus PR. Gratis.
                </p>
              )}

              <AuthActions
                className="desktop-auth-actions"
                isAuthenticated={isAuthenticated}
                username={username}
                onLogout={() => {
                  signOut();
                  navigate("/");
                }}
                placement="bottom"
                withTextRoll
              />
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
