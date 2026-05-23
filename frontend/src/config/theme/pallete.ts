// --- Brand Tokens -------------------------------------------------------------
const brand = {
  indigo: {
    50: "#eef2ff",
    100: "#e0e7ff",
    200: "#c7d2fe",
    300: "#a5b4fc",
    400: "#818cf8",
    500: "#6366f1", // primary
    600: "#4f46e5",
    700: "#4338ca",
    800: "#3730a3",
    900: "#312e81",
  },
  emerald: {
    50: "#ecfdf5",
    100: "#d1fae5",
    200: "#a7f3d0",
    300: "#6ee7b7",
    400: "#34d399",
    500: "#10b981", // secondary / success
    600: "#059669",
    700: "#047857",
  },
  amber: { 400: "#fbbf24", 500: "#f59e0b" },
  rose: { 400: "#fb7185", 500: "#f43f5e" },
  sky: { 400: "#38bdf8", 500: "#0ea5e9" },
  navy: {
    900: "#0f172a",
    800: "#0f1629",
    750: "#111827",
    700: "#1e293b",
    600: "#334155",
    500: "#475569",
    400: "#64748b",
    300: "#94a3b8",
    200: "#cbd5e1",
    100: "#e2e8f0",
    50: "#f8fafc",
  },
};

const palette = {
  primary: {
    light: brand.indigo[400],
    main: brand.indigo[500],
    dark: brand.indigo[600],
    contrastText: "#ffffff",
  },

  secondary: {
    light: brand.emerald[400],
    main: brand.emerald[500],
    dark: brand.emerald[600],
    contrastText: "#ffffff",
  },

  error: {
    light: brand.rose[400],
    main: brand.rose[500],
    dark: "#c0192e",
    contrastText: "#ffffff",
  },

  warning: {
    light: brand.amber[400],
    main: brand.amber[500],
    dark: "#b45309",
    contrastText: "#ffffff",
  },

  info: {
    light: brand.sky[400],
    main: brand.sky[500],
    dark: "#0369a1",
    contrastText: "#ffffff",
  },

  success: {
    light: brand.emerald[400],
    main: brand.emerald[500],
    dark: brand.emerald[700],
    contrastText: "#ffffff",
  },
};

export default palette;
