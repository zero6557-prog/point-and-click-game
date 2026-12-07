// Tuning, dialogue and hotspot definitions for
// "The Lighthouse Keeper's Last Night".

export const SCENE = { width: 1280, height: 360 };

export const DIALOGUE = {
  opening:
    "The storm is coming fast. I need the brass key, the oil lamp and the logbook — then I light the lamp before dark, or no ship finds the shore.",
  key:
    "The brass key — still warm from the desk. With this, the lighthouse door will open.",
  lamp:
    "The oil lamp, full and freshly trimmed. This small flame has to outshine the whole storm.",
  logbook:
    "The logbook says the last keeper lit the lamp at dusk every night for forty years. Tonight it is my turn.",
  locked:
    "Locked tight. I still need the key, the lamp and the logbook before I open this door.",
  win:
    "The light is lit! Through the storm, every ship tonight will find the shore. Mara did it — one last night, one bright light.",
};

export const WIN_TITLE = "THE LIGHT IS LIT";

export const HOTSPOTS = [
  { id: "key", key: "1", label: "Brass Key", x: 170, y: 252 },
  { id: "lamp", key: "2", label: "Oil Lamp", x: 450, y: 196 },
  { id: "logbook", key: "3", label: "Logbook", x: 660, y: 252 },
];

export const DOOR = { x: 1080, y: 252, label: "Door — L" };
