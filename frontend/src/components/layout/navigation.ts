export interface NavigationItem {
  label: string;
  to: string;
  icon: NavigationIconName;
}

export type NavigationIconName =
  | "activity"
  | "barbell"
  | "clock"
  | "document"
  | "home"
  | "plus"
  | "progress"
  | "search"
  | "stopwatch"
  | "trophy"
  | "user";

/* ========================================
   NAVEGACIÓN PÚBLICA
   ======================================== */

export const publicNavigation: readonly NavigationItem[] = [
  { label: "Inicio", to: "/", icon: "home" },
  { label: "Ejercicios", to: "/exercises", icon: "activity" },
  { label: "WODs", to: "/wods", icon: "barbell" },
  { label: "Entrar", to: "/login", icon: "user" },
];

/* ========================================
   DOCK MÓVIL PÚBLICO — 3 DESTINOS
   La pestaña «Progreso» bloqueada y «Entrar» los añade MobileNavigation.
   ======================================== */

export const mobilePublicNavigation: readonly NavigationItem[] = [
  { label: "Inicio", to: "/", icon: "home" },
  { label: "Ejercicios", to: "/exercises", icon: "barbell" },
  { label: "WODs", to: "/wods", icon: "stopwatch" },
];

/* ========================================
   DOCK MÓVIL CON SESIÓN — 4 DESTINOS
   El botón central «+» lo añade MobileNavigation entre Explorar y Progreso.
   ======================================== */

export const mobileAuthNavigation: readonly NavigationItem[] = [
  { label: "Inicio", to: "/", icon: "home" },
  { label: "Explorar", to: "/wods", icon: "search" },
  { label: "Progreso", to: "/my-exercise-results", icon: "progress" },
  { label: "Mis WODs", to: "/my-wods", icon: "document" },
];

/* ========================================
   NAVEGACIÓN PERSONAL
   ======================================== */

export const personalNavigation: readonly NavigationItem[] = [
  { label: "Mis WODs", to: "/my-wods", icon: "document" },
  { label: "Crear WOD", to: "/create-wod", icon: "plus" },
  { label: "Historial", to: "/history", icon: "clock" },
  { label: "Registrar marca", to: "/exercise-results/new", icon: "plus" },
  { label: "Benchmarks", to: "/my-exercise-results", icon: "activity" },
  { label: "Mejores marcas", to: "/personal-bests", icon: "trophy" },
];

/* ========================================
   DOCK MÓVIL — 5 SECCIONES
   ======================================== */

export const mobilePrimaryNavigation: readonly NavigationItem[] = [
  publicNavigation[0], // Inicio
  publicNavigation[1], // Ejercicios
  publicNavigation[2], // WODs
  personalNavigation[0], // Mis WODs

  {
    label: "Benchmarks",
    to: "/my-exercise-results",
    icon: "trophy",
  },

  personalNavigation[2], // Historial
];

/* ========================================
   NAVEGACIÓN SECUNDARIA
   ======================================== */

export const mobileMoreNavigation: readonly NavigationItem[] = [];
