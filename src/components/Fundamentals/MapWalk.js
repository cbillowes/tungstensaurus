import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import shared from '../Paradigms/styles.module.css';
import { GOAL, PLACES, START, STREETS, walk } from './walks';
import styles from './styles.module.css';

const METHODS = [
  { value: 'breadth', label: 'Breadth-first' },
  { value: 'depth', label: 'Depth-first' },
  { value: 'dijkstra', label: 'Dijkstra' },
];
const HOW = {
  breadth: 'Visit everything one street away, then everything two streets away. It keeps the waiting places in a queue.',
  depth: 'Keep walking until you can’t, then turn back. It keeps the waiting places in a stack.',
  dijkstra: 'Always go to the place that’s the fewest minutes from home. It keeps the waiting places in a priority queue.',
};
const VERDICTS = {
  breadth: 'The fewest streets, but it never looked at the minutes. Good for "how many handshakes away?", less good for catching a train.',
  depth: 'You did get there, with some sightseeing. Depth-first finds a way, and makes no promises about which one. Use it to visit everything, or to find circles.',
  dijkstra: 'The quickest way, even though it has more turns. Add a hint about which direction the museum is in and you have A*, which is roughly what games do.',
};

/** Finds a way across town, one place at a time. */
export default function MapWalk() {
  const [method, setMethod] = useState('breadth');
  const [at, setAt] = useState(0);
  const visits = walk(method);
  const { path, minutes } = visits[at];
  const finished = at === visits.length - 1;
  const visited = visits.slice(0, at + 1).map((visit) => visit.path.at(-1));
  const onPath = ([a, b]) => path.some((place, i) =>
    (place === a && path[i + 1] === b) || (place === b && path[i + 1] === a));

  return (
    <div className={shared.card}>
      <p className={shared.heading}>Find a way from {START} to the {GOAL}</p>
      <Choices
        label="How to search"
        options={METHODS}
        value={method}
        onChange={(value) => {
          setMethod(value);
          setAt(0);
        }}
      />
      <svg
        className={styles.map}
        viewBox="0 0 440 300"
        role="img"
        aria-label={`A map of seven places joined by streets. Visited so far: ${visited.join(', ')}`}
      >
        {STREETS.map((street) => {
          const [from, to] = [PLACES[street[0]], PLACES[street[1]]];
          const [x, y] = [(from.x + to.x) / 2, (from.y + to.y) / 2];
          return (
            <g key={street.join()} data-path={onPath(street)}>
              <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
              <circle className={styles.minutes} cx={x} cy={y} r="12" />
              <text x={x} y={y}>{street[2]}</text>
            </g>
          );
        })}
        {Object.entries(PLACES).map(([name, { x, y, above }]) => {
          const turn = visited.indexOf(name);
          return (
            <g key={name} className={styles.place} data-visited={turn >= 0} data-path={path.includes(name)}>
              <circle cx={x} cy={y} r="16" />
              <text x={x} y={y}>{turn >= 0 ? turn + 1 : ''}</text>
              <text className={styles.name} x={x} y={above ? y - 28 : y + 30}>{name}</text>
            </g>
          );
        })}
      </svg>
      <p className={shared.label}>
        Numbers on the streets are minutes. Numbers in the places show the order you visit them.
      </p>
      <div className={shared.actions}>
        <button type="button" className={shared.primary} onClick={() => setAt(finished ? 0 : at + 1)}>
          {finished ? 'Start again' : 'Visit the next place'}
        </button>
        <button type="button" disabled={finished} onClick={() => setAt(visits.length - 1)}>Skip to the end</button>
      </div>
      <div aria-live="polite" className={shared.result}>
        <p className={shared.row}>
          {path.join(' → ')}
          {finished && `: ${path.length - 1} streets, ${minutes} minutes`}
        </p>
        <p>{finished ? VERDICTS[method] : HOW[method]}</p>
      </div>
    </div>
  );
}
