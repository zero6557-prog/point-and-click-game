// Game state and the actions that change it.
// Pure state transitions: rendering happens in render.js.

import { DIALOGUE } from "./config.js";

export const state = {
  hasKey: false,
  hasLamp: false,
  logbookRead: false,
  lit: false,
  won: false,
  dialogue: DIALOGUE.opening,
};

export function resetState() {
  state.hasKey = false;
  state.hasLamp = false;
  state.logbookRead = false;
  state.lit = false;
  state.won = false;
  state.dialogue = DIALOGUE.opening;
}

function missing() {
  const need = [];
  if (!state.hasKey) need.push("the brass key");
  if (!state.hasLamp) need.push("the oil lamp");
  if (!state.logbookRead) need.push("the logbook");
  return need;
}

export function collectKey() {
  if (state.hasKey) {
    state.dialogue = "I already have the brass key.";
    return;
  }
  state.hasKey = true;
  state.dialogue = DIALOGUE.key;
}

export function collectLamp() {
  if (state.hasLamp) {
    state.dialogue = "The oil lamp is already in my hand.";
    return;
  }
  state.hasLamp = true;
  state.dialogue = DIALOGUE.lamp;
}

export function readLogbook() {
  if (state.logbookRead) {
    state.dialogue = "I have read the logbook. Dusk is coming — light the lamp.";
    return;
  }
  state.logbookRead = true;
  state.dialogue = DIALOGUE.logbook;
}

export function tryLight() {
  if (state.won) {
    state.dialogue = DIALOGUE.win;
    return;
  }
  const need = missing();
  if (need.length > 0) {
    state.dialogue = `${DIALOGUE.locked} Still missing: ${need.join(", ")}.`;
    return;
  }
  state.lit = true;
  state.won = true;
  state.dialogue = DIALOGUE.win;
}
