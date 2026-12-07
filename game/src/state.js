// Game state: what Mara holds, what she remembers, and whether the light is lit.
// Pure logic, no DOM here, so the same state can be staged for screenshots.
import { DIALOGUE } from './config.js';

export function createState() {
  return {
    key: false,
    lamp: false,
    logRead: false,
    lit: false,
    won: false,
    dialogue: DIALOGUE.start,
  };
}

/** Mara takes the brass key from the desk. */
export function collectKey(state) {
  if (state.key) {
    state.dialogue = DIALOGUE.keyAgain;
    return state;
  }
  state.key = true;
  state.dialogue = state.lamp ? DIALOGUE.both : DIALOGUE.key;
  return state;
}

/** Mara takes the oil lamp from the desk. */
export function collectLamp(state) {
  if (state.lamp) {
    state.dialogue = DIALOGUE.lampAgain;
    return state;
  }
  state.lamp = true;
  state.dialogue = state.key ? DIALOGUE.both : DIALOGUE.lamp;
  return state;
}

/** Mara reads the logbook. She remembers what it said afterwards. */
export function readLogbook(state) {
  if (state.logRead) {
    state.dialogue = DIALOGUE.logbookAgain;
    return state;
  }
  state.logRead = true;
  state.dialogue = DIALOGUE.logbook;
  return state;
}

/**
 * Mara tries the lighthouse door. It opens only with the key and the lamp;
 * with both, the lamp is lit at the top and the game is won.
 */
export function tryLighthouse(state) {
  if (state.won) return state;
  if (!state.key || !state.lamp) {
    state.dialogue = DIALOGUE.locked;
    return state;
  }
  state.lit = true;
  state.won = true;
  state.dialogue = DIALOGUE.win;
  return state;
}

/** Start over from the beginning. */
export function restartState() {
  return createState();
}
