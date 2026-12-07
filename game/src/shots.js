// Stages the three screenshot states for headless captures:
// "start" — opening scene, "play" — mid-game, "win" — light lit.

import { resetState, collectKey, collectLamp, readLogbook, tryLight } from "./state.js";
import { render } from "./render.js";

export function stage(name) {
  resetState();
  if (name === "play") {
    collectKey();
    readLogbook();
  } else if (name === "win") {
    collectKey();
    collectLamp();
    readLogbook();
    tryLight();
  }
  render();
}
