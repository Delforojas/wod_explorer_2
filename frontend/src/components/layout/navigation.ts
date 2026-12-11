export interface NavigationItem {
  label: string;
  to: string;
  icon: NavigationIconName;
  /** Rutas que marcan el elemento como activo (además de `to`). */
  activePaths?: readonly string[];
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
  { label: "Ejercicios", to: "/exercises", icon: "barbell" },
  { label: "WODs", to: "/wods", icon: "stopwatch" },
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
   PROGRESO — 3 PESTAÑAS SOBRE RUTAS EXISTENTES
   ======================================== */

export const progressNavigation: readonly NavigationItem[] = [
  { label: "Diario", to: "/history", icon: "clock" },
  { label: "Récords", to: "/my-exercise-results", icon: "barbell" },
  { label: "Benchmarks", to: "/personal-bests", icon: "trophy" },
];

const progressPaths = progressNavigation.map((item) => item.to);

const progressItem: NavigationItem = {
  label: "Progreso",
  to: "/history",
  icon: "progress",
  activePaths: progressPaths,
};

/* ========================================
   DOCK MÓVIL CON SESIÓN — 4 DESTINOS
   El botón central «+» lo añade MobileNavigation entre Explorar y Progreso.
   ======================================== */

export const mobileAuthNavigation: readonly NavigationItem[] = [
  { label: "Inicio", to: "/", icon: "home" },
  { label: "Explorar", to: "/wods", icon: "search" },
  progressItem,
  { label: "Mis WODs", to: "/my-wods", icon: "document" },
];

/* ========================================
   NAVEGACIÓN PERSONAL
   ======================================== */

export const personalNavigation: readonly NavigationItem[] = [
  { label: "Mis WODs", to: "/my-wods", icon: "document" },
  { label: "Crear WOD", to: "/create-wod", icon: "plus" },
  { label: "Registrar marca", to: "/exercise-results/new", icon: "plus" },
  progressItem,
];

/* ========================================
   BARRA LATERAL — DOS GRUPOS
   Mismos datos (rutas, iconos y `activePaths`) que el resto de listas.
   ======================================== */

export const exploreNavigation: readonly NavigationItem[] = publicNavigation;

export const trainingNavigation: readonly NavigationItem[] = [
  personalNavigation[0], // Mis WODs
  progressItem,
];

/* ========================================
   BARRA LATERAL CON SESIÓN (lista plana)
   ======================================== */

export const mobilePrimaryNavigation: readonly NavigationItem[] = [
  publicNavigation[0], // Inicio
  publicNavigation[1], // Ejercicios
  publicNavigation[2], // WODs
  personalNavigation[0], // Mis WODs
  progressItem,
];

/* ========================================
   NAVEGACIÓN SECUNDARIA
   ======================================== */

export const mobileMoreNavigation: readonly NavigationItem[] = [];
