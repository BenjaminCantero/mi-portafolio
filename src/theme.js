const KEY = "tema";
const COLORS = { claro: "#fafbfb", oscuro: "#101719" };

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
