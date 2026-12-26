export const ROOM = 20;
export const OPERATING = 2500;
export const MELTING = 3422;
export const MAX = 3500;

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

const STEEL = [122, 132, 142];

/** Colour of a glowing body, after Tanner Helland's blackbody approximation. */
function blackbody(celsius) {
  const k = clamp(celsius + 273, 1000, 6600) / 100;
  return [
    255,
    clamp(99.47 * Math.log(k) - 161.12, 0, 255),
    k <= 19 ? 0 : clamp(138.52 * Math.log(k - 10) - 305.04, 0, 255),
  ];
}

/** Wire colour and light output (0 to 1) at a given temperature. */
export function heatAt(celsius) {
  // Things start to glow visibly at about 525 °C, the Draper point.
  const glow = clamp((celsius - 525) / (MELTING - 525), 0, 1);
  const visible = clamp((celsius - 450) / 500, 0, 1);
  const hot = mix(blackbody(celsius), [255, 255, 255], glow ** 3 * 0.55);
  const dimmed = hot.map((v) => v * (0.62 + 0.38 * Math.min(glow * 2.2, 1)));
  return { wire: mix(STEEL, dimmed, visible).join(' '), glow };
}

const NOTES = [
  [ROOM, 'Room temperature. Solid, grey, unimpressed.'],
  [525, 'The Draper point, where everything starts to glow.'],
  [1085, 'Copper has melted.'],
  [1538, 'Iron has melted. Tungsten hasn’t noticed.'],
  [1768, 'Platinum has melted. Still fine.'],
  [2400, 'The working temperature of a classic light bulb.'],
  [2900, 'Bright, brilliant and not sustainable.'],
  [3250, 'Careful now.'],
];

export const noteAt = (celsius) =>
  NOTES.findLast(([from]) => celsius >= from)?.[1] ?? NOTES[0][1];
