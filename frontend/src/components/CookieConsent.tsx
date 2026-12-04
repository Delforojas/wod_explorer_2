import { useEffect, useState } from "react";

const CONSENT_KEY = "wod-analytics-consent";

type Consent = "accepted" | "rejected";

function removeAnalyticsCookies() {
  const hostname = window.location.hostname;

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter(
      (name) =>
        name === "_ga" ||
        name.startsWith("_ga_") ||
        name === "_gid" ||
        name === "_gat",
    );

  for (const name of cookieNames) {
    document.cookie = `${name}=; Max-Age=0; path=/`;

    if (hostname === "wodexplorer.es" || hostname.endsWith(".wodexplorer.es")) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.wodexplorer.es`;
    }
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(
    () => localStorage.getItem(CONSENT_KEY) === null,
  );
  useEffect(() => {
    function openCookiePreferences() {
      setVisible(true);
    }

    window.addEventListener(
      "wod:open-cookie-preferences",
      openCookiePreferences,
    );

    return () => {
      window.removeEventListener(
        "wod:open-cookie-preferences",
        openCookiePreferences,
      );
    };
  }, []);

  function saveConsent(value: Consent) {
    if (value === "rejected") {
      removeAnalyticsCookies();
    }

    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);

    // Recarga para aplicar la preferencia en index.html.
    window.location.reload();
  }

  if (!visible) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-label="Preferencias de cookies"
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        width: "min(420px, calc(100vw - 40px))",
        boxSizing: "border-box",
        zIndex: 10000,
        padding: 20,
        borderRadius: 12,
        background: "#1c1c1c",
        color: "#ffffff",
        border: "1px solid #555",
        boxShadow: "0 8px 32px #0006",
      }}
    >
      <h2>Preferencias de cookies</h2>

      <p>
        Utilizamos Google Analytics para conocer cómo se utiliza WOD Explorer y
        mejorar la aplicación. Las cookies analíticas son opcionales.
      </p>

      <p>
        Puedes aceptar o rechazar estas cookies y cambiar tu decisión cuando
        quieras.
      </p>

      <p>
        <a href="/privacy" style={{ color: "#93c5fd" }}>
          Información de privacidad
        </a>
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          type="button"
          onClick={() => saveConsent("rejected")}
          style={{ flex: 1, padding: 12 }}
        >
          Rechazar
        </button>

        <button
          type="button"
          onClick={() => saveConsent("accepted")}
          style={{ flex: 1, padding: 12 }}
        >
          Aceptar
        </button>
      </div>
    </aside>
  );
}
