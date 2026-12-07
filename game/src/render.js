// Renders the scene, dialogue and inventory from the state.

import { state } from "./state.js";
import { WIN_TITLE } from "./config.js";

function el(id) {
  return document.getElementById(id);
}

export function render() {
  el("dialogue-line").textContent = state.dialogue;

  const key = el("inv-key");
  key.classList.toggle("held", state.hasKey);
  key.textContent = state.hasKey ? "Brass Key ✓" : "· Brass Key ·";

  const lamp = el("inv-lamp");
  lamp.classList.toggle("held", state.hasLamp);
  lamp.textContent = state.hasLamp ? "Oil Lamp ✓" : "· Oil Lamp ·";

  const log = el("inv-log");
  log.classList.toggle("held", state.logbookRead);
  log.textContent = state.logbookRead ? "Logbook read ✓" : "· Logbook ·";

  el("hotspot-key").classList.toggle("done", state.hasKey);
  el("hotspot-lamp").classList.toggle("done", state.hasLamp);
  el("hotspot-logbook").classList.toggle("done", state.logbookRead);

  el("beam").classList.toggle("on", state.lit);
  el("lamp-glow").classList.toggle("on", state.lit);

  const banner = el("win-banner");
  banner.classList.toggle("show", state.won);
  el("win-title").textContent = WIN_TITLE;
}
