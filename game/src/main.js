// Wires the game together. A ?shot=start|play|win query stages a
// screenshot state; otherwise the game starts at the opening line.

import { render } from "./render.js";
import { initInput } from "./input.js";
import { stage } from "./shots.js";

initInput();

const shot = new URLSearchParams(window.location.search).get("shot");
if (shot) {
  stage(shot);
} else {
  render();
}
