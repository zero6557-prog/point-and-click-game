// Boot and the one loop: the game is event-driven, so there is no frame
// loop — a click or a key changes the state and the renderer repaints it.
//
// ?shot=start|play|win stages that scene instead of starting fresh,
// paints it twice and sets window.__shotReady for a screenshot.
import { createState } from './state.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = createState();
const renderer = createRenderer(document);
const input = createInput(document, state, (next) => renderer.render(next));

function runShot(name) {
  stageShot(name, state);
  let painted = 0;
  function paint() {
    renderer.render(state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  input.bind();
  renderer.render(state);
}

if (shot) runShot(shot);
else runGame();
