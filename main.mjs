import { bootModernMario } from "./boot.mjs";

async function main() {
  try {
    await bootModernMario();
  } catch (error) {
    const box = document.getElementById("modern-error");
    if (box) {
      box.hidden = false;
      box.textContent = "Ошибка запуска: " + (error?.message || String(error));
    }
    console.error(error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main, { once: true });
} else {
  main();
}
