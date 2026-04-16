export function normalizeViewport() {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  document.body.style.margin = "0";
  document.body.style.background = "#000";

  const canvas = document.querySelector("canvas");
  if (canvas) {
    canvas.style.display = "block";
    canvas.style.margin = "0 auto";
    canvas.style.maxWidth = "100vw";
    canvas.style.maxHeight = "100dvh";
    canvas.style.width = "100vw";
    canvas.style.height = "auto";
    canvas.style.objectFit = "contain";
  }
}

export function watchViewport() {
  normalizeViewport();
  window.addEventListener("resize", normalizeViewport);
  window.addEventListener("orientationchange", () => {
    setTimeout(normalizeViewport, 180);
  });
}
