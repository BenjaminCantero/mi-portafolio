const KEY = "tema";
const COLORS = { dia: "#cfe0e6", noche: "#0e2233" };

function saved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // almacenamiento bloqueado: se usa la preferencia del sistema
  }
}

export function initialTheme() {
  const value = saved();
  if (value === "dia" || value === "noche") return value;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "noche" : "dia";
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // sin almacenamiento, el tema dura lo que dure la visita
  }
}
