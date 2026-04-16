import { legacyScripts } from "./config.mjs";
import { loadLegacyScripts } from "./loader.mjs";
import { patchLegacyMapLoading } from "./maps-patch.mjs";
import { installMobileInput } from "./input.mjs";
import { watchViewport } from "./viewport.mjs";

export async function bootModernMario() {
  patchLegacyMapLoading();
  await loadLegacyScripts(legacyScripts);

  if (typeof window.FullScreenMario !== "function") {
    throw new Error("Не найдена функция запуска FullScreenMario.");
  }

  window.FullScreenMario();
  watchViewport();
  installMobileInput();

  setTimeout(() => {
    document.body.classList.add("modern-hint-hidden");
  }, 1800);
}
