// Every tuning number, line of dialogue and hotspot in one place.
// The Lighthouse Keeper's Last Night: Mara, a lighthouse keeper, on a
// stormy cliff at dusk. Three hotspots, two inventory objects, one lamp to light.

export const DIALOGUE = {
  start: 'The storm is coming — light the lamp before dark, or no ship finds the shore.',
  key: 'A brass key, cold as the sea. It fits the lighthouse door. Mara remembers: the door has not opened in weeks.',
  lamp: 'The oil lamp is full. Mara remembers the key is on the desk — the door will not open without it.',
  both: 'Key and lamp in hand. Mara knows what comes next: open the lighthouse door and light the lamp at the top.',
  logbook: "The logbook says: 'Wind north-east. Keep the light burning all night.' Mara remembers her father writing those same words.",
  logbookAgain: 'Mara has read the logbook already. The wind is north-east, and the light must burn all night.',
  keyAgain: 'Mara already holds the brass key. It is cold, and it fits the lighthouse door.',
  lampAgain: 'Mara already holds the oil lamp. It is full, and it is waiting for the top of the tower.',
  locked: 'The lighthouse door is locked. Mara needs the brass key — and the oil lamp, before she climbs.',
  win: 'The light is lit! Through the storm, every ship tonight will find the shore. Mara did it — one last night, one bright light.',
};

export const HOTSPOTS = [
  { id: 'key', key: '1', label: 'Brass Key' },
  { id: 'lamp', key: '2', label: 'Oil Lamp' },
  { id: 'logbook', key: '3', label: 'Logbook' },
];

export const WIN_TITLE = 'THE LIGHT IS LIT';
