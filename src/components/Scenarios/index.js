import { useRef, useState } from 'react';
import styles from './styles.module.css';

/**
 * Work situations with a few ways to respond, shown one at a time.
 * items: [{ question, options: [{ answer, reply, senior? }] }]
 */
export default function Scenarios({ items, done }) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const question = useRef(null);

  const goTo = (next) => {
    setIndex(next);
    setChosen(null);
    question.current.focus({ preventScroll: true });
  };

  const finished = index === items.length;
  const item = items[index];
  const last = index === items.length - 1;
  const reply = item?.options[chosen];

  return (
    <div className={styles.card}>
      <p className={styles.count}>
        {finished ? 'All done' : `Situation ${index + 1} of ${items.length}`}
      </p>
      <p className={styles.question} ref={question} tabIndex={-1}>
        {finished ? done : item.question}
      </p>

      {!finished && (
        <div className={styles.options}>
          {item.options.map(({ answer, senior }, option) => (
            <button
              key={answer}
              type="button"
              aria-pressed={chosen === option}
              data-senior={Boolean(senior)}
              onClick={() => setChosen(option)}
            >
              {answer}
            </button>
          ))}
        </div>
      )}

      <p aria-live="polite" className={styles.reply}>
        {reply && (
          <>
            <strong>{reply.senior ? 'That’s the senior move.' : 'Not quite.'}</strong>{' '}
            {reply.reply}
          </>
        )}
      </p>

      {finished ? (
        <button type="button" className={styles.next} onClick={() => goTo(0)}>
          Start again
        </button>
      ) : (
        reply && (
          <button type="button" className={styles.next} onClick={() => goTo(index + 1)}>
            {last ? 'Finish' : 'Next situation'}
          </button>
        )
      )}
    </div>
  );
}
