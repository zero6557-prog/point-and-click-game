// Mouse clicks and keyboard controls.

import { collectKey, collectLamp, readLogbook, tryLight, resetState } from "./state.js";
import { render } from "./render.js";

function act(fn) {
  fn();
  render();
}

export function initInput() {
  document.getElementById("hotspot-key").addEventListener("click", () => act(collectKey));
  document.getElementById("hotspot-lamp").addEventListener("click", () => act(collectLamp));
  document.getElementById("hotspot-logbook").addEventListener("click", () => act(readLogbook));
  document.getElementById("door").addEventListener("click", () => act(tryLight));

  document.addEventListener("keydown", (event) => {
    const k = event.key.toLowerCase();
    if (k === "1") act(collectKey);
    else if (k === "2") act(collectLamp);
    else if (k === "3") act(readLogbook);
    else if (k === "l") act(tryLight);
    else if (k === "r") act(resetState);
  });
}
