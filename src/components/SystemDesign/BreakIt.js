import { useState } from 'react';
import styles from './styles.module.css';

const PARTS = [
  { id: 'images', name: 'Image store', job: 'Posters and photos' },
  { id: 'balancer', name: 'Load balancer', job: 'Shares out visitors' },
  { id: 'serverA', name: 'Server A', job: 'Runs the shop' },
  { id: 'serverB', name: 'Server B', job: 'Also runs the shop' },
  { id: 'cache', name: 'Cache', job: 'Remembers popular shows' },
  { id: 'database', name: 'Database', job: 'Knows who bought what' },
  { id: 'emails', name: 'Email worker', job: 'Sends tickets from a queue' },
];

function describe(broken) {
  const off = (id) => broken.includes(id);
  if (broken.length === 0) {
    return { headline: 'Everything works. Tickets are selling.', effects: ['Nobody has thanked you. This is normal.'] };
  }
  if (off('balancer') || (off('serverA') && off('serverB'))) {
    return {
      headline: 'Nobody can get in.',
      effects: [
        off('balancer')
          ? 'Both servers could be fine, but every visitor comes through one door and it’s stuck. That’s a single point of failure.'
          : 'You had a spare server, and now you’ve broken that too. Two copies survive one failure, not two.',
      ],
    };
  }

  const effects = [];
  if (off('database')) {
    effects.push(
      off('cache')
        ? 'There’s nothing to show and nothing to sell. The page loads, and that’s the best thing you can say about it.'
        : 'Nobody can buy a ticket. Popular shows still appear, because the cache remembers them.',
    );
  } else if (off('cache')) {
    effects.push('Pages are slower, and the database is suddenly doing all the work. On a quiet day it copes. On a busy one, it’s next.');
  }
  if (off('serverA') || off('serverB')) {
    effects.push('Visitors don’t notice, as long as one server can carry the load of two. Did anyone check?');
  }
  if (off('emails')) {
    effects.push('Tickets still sell. The emails wait in their queue and go out late, so the only people who notice are the ones refreshing their inbox.');
  }
  if (off('images')) {
    effects.push('The posters are missing. It’s ugly, and it still takes money.');
  }
  return {
    headline: off('database')
      ? 'The shop is open, but the till is broken.'
      : 'Still selling, with a limp.',
    effects,
  };
}

/** A ticket shop whose parts can be switched off, to see what visitors would notice. */
export default function BreakIt() {
  const [broken, setBroken] = useState([]);
  const { headline, effects } = describe(broken);
  const toggle = (id) =>
    setBroken(broken.includes(id) ? broken.filter((other) => other !== id) : [...broken, id]);

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Choose a part of this ticket shop to break</p>
      <div className={styles.parts} role="group" aria-label="Parts of the ticket shop">
        {PARTS.map(({ id, name, job }) => (
          <button
            key={id}
            type="button"
            aria-pressed={broken.includes(id)}
            aria-label={`Break the ${name}`}
            onClick={() => toggle(id)}
          >
            <strong>{name}</strong>
            <span>{broken.includes(id) ? 'Broken' : job}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.result}>
        <p><strong>{headline}</strong></p>
        <ul>
          {effects.map((effect) => <li key={effect}>{effect}</li>)}
        </ul>
      </div>
      {broken.length > 0 && (
        <button type="button" className={styles.primary} onClick={() => setBroken([])}>
          Fix everything
        </button>
      )}
    </div>
  );
}
