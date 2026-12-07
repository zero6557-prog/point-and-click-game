// Mouse and keyboard input: clicks on hotspots and the lighthouse,
// keys 1/2/3 for the hotspots, L for the lighthouse, R to restart.
// The cursor is a pointer over anything that answers back.
import { collectKey, collectLamp, readLogbook, tryLighthouse } from './state.js';

export function createInput(document, state, render) {
  function act(action) {
    if (action === 'collect-key') collectKey(state);
    else if (action === 'collect-lamp') collectLamp(state);
    else if (action === 'read-logbook') readLogbook(state);
    else if (action === 'lighthouse') tryLighthouse(state);
    render(state);
  }

  function bind() {
    document.querySelectorAll('.hotspot').forEach((el) => {
      el.addEventListener('click', () => act(el.dataset.action));
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          act(el.dataset.action);
        }
      });
    });
    const lighthouse = document.getElementById('lighthouse');
    lighthouse.style.cursor = 'pointer';
    lighthouse.addEventListener('click', () => act('lighthouse'));
    document.getElementById('restart').addEventListener('click', () => {
      window.location.reload();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === '1') act('collect-key');
      else if (event.key === '2') act('collect-lamp');
      else if (event.key === '3') act('read-logbook');
      else if (event.key === 'l' || event.key === 'L') act('lighthouse');
      else if (event.key === 'r' || event.key === 'R') window.location.reload();
    });
  }

  return { act, bind };
}
