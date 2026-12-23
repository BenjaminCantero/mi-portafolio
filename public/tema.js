// Antes del primer pintado, incluso si la hidratación tarda en llegar.
{
  let theme;
  try {
    theme = localStorage.getItem("tema");
  } catch {
    // Si el almacenamiento está bloqueado se usa la preferencia del sistema.
  }
  if (theme !== "claro" && theme !== "oscuro") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  }
  document.documentElement.dataset.theme = theme;
}
