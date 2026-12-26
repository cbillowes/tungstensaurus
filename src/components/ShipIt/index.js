import { useRef, useState } from 'react';
import { DAYS, TASKS, verdict } from './tasks';
import styles from './styles.module.css';

function Outcomes({ title, tasks, result }) {
  return (
    <>
      <p className={styles.listTitle}>{title}</p>
      <ul className={styles.outcomes}>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.name}</strong>
            <div>{task[result]}</div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** A small game: spend a few days on a feature, ship it and see what happens. */
export default function ShipIt() {
  const [picked, setPicked] = useState([]);
  const [shipped, setShipped] = useState(false);
  const heading = useRef(null);

  const left = DAYS - picked.length;
  const isPicked = ({ id }) => picked.includes(id);

  const toggle = ({ id }) =>
    setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked, id]);

  // The button that was pressed disappears, so move focus to the top of the card.
  const show = (next) => {
    setShipped(next);
    heading.current.focus({ preventScroll: true });
    heading.current.scrollIntoView({ block: 'nearest' });
  };

  return (
    <div className={styles.card}>
      <p className={styles.heading} ref={heading} tabIndex={-1}>
        {shipped ? verdict(picked) : `Choose ${DAYS} things to do before you ship`}
      </p>

      {shipped ? (
        <>
          <Outcomes title="What you did" tasks={TASKS.filter(isPicked)} result="done" />
          <Outcomes
            title="What you skipped"
            tasks={TASKS.filter((task) => !isPicked(task))}
            result="skipped"
          />
          <button type="button" className={styles.primary} onClick={() => show(false)}>
            Change my plan
          </button>
        </>
      ) : (
        <>
          <div className={styles.tasks} role="group" aria-label="Things to do before you ship">
            {TASKS.map((task) => (
              <button
                key={task.id}
                type="button"
                aria-pressed={isPicked(task)}
                disabled={left === 0 && !isPicked(task)}
                onClick={() => toggle(task)}
              >
                {task.name}
              </button>
            ))}
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primary}
              disabled={left > 0}
              onClick={() => show(true)}
            >
              Ship it
            </button>
            <span role="status">
              {left > 0
                ? `${left} ${left === 1 ? 'day' : 'days'} left`
                : 'No days left. Ship it, or swap something out.'}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
