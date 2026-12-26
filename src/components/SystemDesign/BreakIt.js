import { useState } from 'react';
import styles from './styles.module.css';

// In the order a visitor meets them.
const STEPS = [
  {
    title: 'Visitors arrive at the front door',
    parts: [{ id: 'balancer', name: 'Load balancer', job: 'Shares out visitors' }],
  },
  {
    title: 'It sends each one to a server',
    parts: [
      { id: 'serverA', name: 'Server A', job: 'Runs the shop' },
      { id: 'serverB', name: 'Server B', job: 'Also runs the shop' },
    ],
  },
  {
    title: 'The server looks things up',
    parts: [
      { id: 'cache', name: 'Cache', job: 'Remembers popular shows' },
      { id: 'database', name: 'Database', job: 'Knows who bought what' },
    ],
  },
  {
    title: 'Two helpers work on the side',
    parts: [
      { id: 'images', name: 'Image store', job: 'Keeps the posters' },
      { id: 'emails', name: 'Email worker', job: 'Sends tickets from a queue' },
    ],
  },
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
    effects.push(
      off('database')
        ? 'No sales means no new tickets to email. Earlier ones wait in their queue and go out late.'
        : 'Tickets still sell. The emails wait in their queue and go out late, so the only people who notice are the ones refreshing their inbox.',
    );
  }
  if (off('images')) {
    effects.push(
      off('database')
        ? 'The posters are missing too, but that’s no longer your biggest problem.'
        : 'The posters are missing. It’s ugly, and it still takes money.',
    );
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
      <p className={styles.heading}>This shop sells tickets. Click a part to break it</p>
      <ol className={styles.steps}>
        {STEPS.map(({ title, parts }) => (
          <li key={title}>
            <p>{title}</p>
            <div className={styles.parts}>
              {parts.map(({ id, name, job }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={broken.includes(id)}
                  aria-label={`Break the ${name}`}
                  onClick={() => toggle(id)}
                >
                  <strong>{name}</strong>
                  <span>{broken.includes(id) ? 'Broken. Click to fix' : job}</span>
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className={styles.result}>
        <p className={styles.label}>What visitors notice</p>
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
