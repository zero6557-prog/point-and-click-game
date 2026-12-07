// Painting the state onto the page: dialogue, inventory, hotspots,
// the lighthouse beam and the win banner. One function, render(state).
export function createRenderer(document) {
  const dialogueText = document.getElementById('dialogue-text');
  const slotKey = document.getElementById('slot-key');
  const slotLamp = document.getElementById('slot-lamp');
  const beam = document.getElementById('beam');
  const beamLeft = document.getElementById('beam-left');
  const lampRoom = document.getElementById('lamp-room');
  const lampHalo = document.getElementById('lamp-halo');
  const winBanner = document.getElementById('win-banner');
  const status = document.getElementById('status');

  function setSlot(slot, filled) {
    slot.classList.toggle('filled', filled);
    slot.querySelector('.slot-state').textContent = filled ? 'Held' : '—';
  }

  function setHotspot(id, taken) {
    const el = document.getElementById('hotspot-' + id);
    if (el) el.classList.toggle('taken', taken);
    const ring = document.querySelector('.ring[data-target="hotspot-' + id + '"]');
    if (ring) ring.classList.toggle('done', taken);
  }

  function render(state) {
    dialogueText.textContent = state.dialogue;
    setSlot(slotKey, state.key);
    setSlot(slotLamp, state.lamp);
    setHotspot('key', state.key);
    setHotspot('lamp', state.lamp);
    setHotspot('logbook', state.logRead);
    const lit = state.lit ? '1' : '0';
    beam.setAttribute('opacity', state.lit ? '0.55' : '0');
    beamLeft.setAttribute('opacity', state.lit ? '0.35' : '0');
    lampRoom.setAttribute('fill', state.lit ? '#ffe9a8' : '#5a5a6a');
    lampHalo.setAttribute('opacity', state.lit ? '1' : '0');
    winBanner.setAttribute('opacity', state.won ? '1' : '0');
    status.textContent = state.dialogue;
    return lit;
  }

  return { render };
}
