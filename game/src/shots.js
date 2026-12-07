// Screenshot scenes behind ?shot=start|play|win. Each one stages a real
// game state (no faked pixels): start is fresh, play has the brass key
// collected and the logbook read, win has both objects and the light lit.
// The same name always stages the same state, so screenshots are deterministic.
import { collectKey, collectLamp, readLogbook, tryLighthouse } from './state.js';

/** Stage `state` to the named scene and return the state to draw. */
export function stageShot(name, state) {
  if (name === 'play') {
    collectKey(state);
    readLogbook(state);
    return state;
  }
  if (name === 'win') {
    collectKey(state);
    collectLamp(state);
    readLogbook(state);
    tryLighthouse(state);
    return state;
  }
  return state;
}
