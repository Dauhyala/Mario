import { keyBindings } from "./config.mjs";

function dispatchLegacyKey(which, isDown) {
  const payload = { which, keyCode: which };

  try {
    if (isDown && typeof window.keydown === "function") {
      window.keydown(payload);
      return;
    }
    if (!isDown && typeof window.keyup === "function") {
      window.keyup(payload);
      return;
    }
  } catch (err) {}

  try {
    const evt = new KeyboardEvent(isDown ? "keydown" : "keyup", {
      bubbles: true,
      cancelable: true
    });
    Object.defineProperty(evt, "which", { get: () => which });
    Object.defineProperty(evt, "keyCode", { get: () => which });
    document.dispatchEvent(evt);
    window.dispatchEvent(evt);
  } catch (err) {}
}

function bindPressable(el, which) {
  const active = new Map();

  const press = (ev) => {
    ev.preventDefault();
    el.classList.add("is-active");
    active.set(ev.pointerId, true);
    dispatchLegacyKey(which, true);
  };

  const release = (ev) => {
    if (!active.has(ev.pointerId)) return;
    active.delete(ev.pointerId);
    el.classList.remove("is-active");
    dispatchLegacyKey(which, false);
  };

  el.addEventListener("pointerdown", press, { passive: false });
  el.addEventListener("pointerup", release, { passive: false });
  el.addEventListener("pointercancel", release, { passive: false });
  el.addEventListener("lostpointercapture", release, { passive: false });
  el.addEventListener("contextmenu", (ev) => ev.preventDefault());
}

export function installMobileInput() {
  document.querySelectorAll("[data-key]").forEach((button) => {
    bindPressable(button, Number(button.getAttribute("data-key")));
  });

  document.querySelectorAll("#modern-touch-zones [data-zone]").forEach((zone) => {
    const action = zone.getAttribute("data-zone");
    bindPressable(zone, keyBindings[action]);
  });

  const hideBtn = document.getElementById("modern-toggle-ui");
  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      document.body.classList.toggle("modern-ui-hidden");
    });
  }

  const fsBtn = document.getElementById("modern-fullscreen");
  if (fsBtn) {
    fsBtn.addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (err) {}
    });
  }

  window.addEventListener("blur", () => {
    document.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
    [37, 38, 39, 16].forEach((code) => dispatchLegacyKey(code, false));
  });
}
