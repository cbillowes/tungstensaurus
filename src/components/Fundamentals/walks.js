/** Where each place is drawn, and which side its name goes. */
export const PLACES = {
  Home: { x: 45, y: 150 },
  Park: { x: 135, y: 50, above: true },
  Bakery: { x: 135, y: 250 },
  School: { x: 240, y: 50, above: true },
  Station: { x: 240, y: 250 },
  Library: { x: 340, y: 50, above: true },
  Museum: { x: 390, y: 150 },
};

/** [from, to, minutes]. The order decides which street is tried first. */
export const STREETS = [
  ['Home', 'Park', 4],
  ['Home', 'Bakery', 2],
  ['Park', 'Bakery', 1],
  ['Bakery', 'Station', 8],
  ['Station', 'School', 2],
  ['Park', 'School', 5],
  ['School', 'Library', 3],
  ['Station', 'Museum', 6],
  ['Library', 'Museum', 2],
];

export const START = 'Home';
export const GOAL = 'Museum';

const neighbours = (place) =>
  STREETS.filter((street) => street.includes(place)).map(([a, b, minutes]) => [a === place ? b : a, minutes]);

/** Which of the waiting places to visit next, as an index. */
const PICK = {
  breadth: () => 0,
  depth: (waiting) => waiting.length - 1,
  dijkstra: (waiting) =>
    waiting.reduce((best, { minutes }, i) => (minutes < waiting[best].minutes ? i : best), 0),
};

/** The places in the order they're visited, each with the path that led there. */
export function walk(method) {
  const waiting = [{ path: [START], minutes: 0 }];
  const visits = [];
  while (waiting.length) {
    const [visit] = waiting.splice(PICK[method](waiting), 1);
    const place = visit.path.at(-1);
    if (visits.some(({ path }) => path.at(-1) === place)) continue;
    visits.push(visit);
    if (place === GOAL) break;
    const next = neighbours(place)
      .filter(([other]) => !visits.some(({ path }) => path.at(-1) === other))
      .map(([other, minutes]) => ({ path: [...visit.path, other], minutes: visit.minutes + minutes }));
    // The last one in is the first one out, so turn them round to try the first street first.
    waiting.push(...(method === 'depth' ? next.reverse() : next));
  }
  return visits;
}
