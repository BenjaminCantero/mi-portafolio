const KEY = "tema";
const COLORS = { claro: "#fafbfb", oscuro: "#14181a" };

function saved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // almacenamiento bloqueado: se usa la preferencia del sistema
  }
}

export function initialTheme() {
  const value = saved();
  if (value === "claro" || value === "oscuro") return value;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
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
