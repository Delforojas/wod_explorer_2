import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import MobileNavigation from "./MobileNavigation";
import Navbar from "./Navbar";
import PulsarGridBackground from "./PulsarGridBackground";
import ScrollToTopButton from "./ScrollToTopButton";
import { useAuth } from "../../auth/useAuth";

/* Rutas sin dock: se quita el hueco que se le reserva (ver `MobileNavigation`). */
const NO_DOCK_PATHS: readonly string[] = ["/login", "/register"];

interface AppLayoutProps {
  children: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const layoutClassName = NO_DOCK_PATHS.includes(pathname)
    ? "app-layout app-layout--no-dock"
    : "app-layout";

  return (
    <div className={layoutClassName}>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <Navbar />

      <main id="main-content" className="app-main" tabIndex={-1}>
        <PulsarGridBackground />

        <div className="app-main-content">{children}</div>
      </main>

      <ScrollToTopButton />

      <MobileNavigation isAuthenticated={isAuthenticated} />

      <Footer isAuthenticated={isAuthenticated} />
    </div>
  );
}

export default AppLayout;
