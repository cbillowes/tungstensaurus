import { answer, clearAnswers, useAnswers } from '@site/src/lib/selfCheck';
import { cheer, FOCUSES, MOMENTS, TIMES } from './routines';
import styles from './styles.module.css';

const FOCUS = 'plan-focus';
const TIME = 'plan-time';
const MOMENT = 'plan-moment';
const DAYS = 'plan-days';

/** Today where the reader is, such as "2026-12-26". */
function today() {
  const now = new Date();
  const pad = (number) => String(number).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function Choices({ question, id, options, value }) {
  return (
    <div role="group" aria-labelledby={id} className={styles.question}>
      <p id={id}>{question}</p>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === value}
            onClick={() => answer(id, option.id)}
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Turns three answers into a small routine, and counts the days it was done. */
export default function RoutineBuilder() {
  const answers = useAnswers();
  const focus = FOCUSES.find(({ id }) => id === answers[FOCUS]);
  const time = TIMES.find(({ id }) => id === answers[TIME]);
  const moment = MOMENTS.find(({ id }) => id === answers[MOMENT]);
  const ready = focus && time && moment;

  const days = Array.isArray(answers[DAYS]) ? answers[DAYS] : [];
  const doneToday = days.includes(today());

  const toggleToday = () => {
    const date = today();
    answer(DAYS, days.includes(date) ? days.filter((day) => day !== date) : [...days, date]);
  };

  const reset = () => {
    if (days.length === 0 || window.confirm('Clear your routine and the days you’ve counted?')) {
      clearAnswers([FOCUS, TIME, MOMENT, DAYS]);
    }
  };

  return (
    <div className={styles.card}>
      <Choices question="What needs the most care?" id={FOCUS} options={FOCUSES} value={focus?.id} />
      <Choices question="How long, on a normal day?" id={TIME} options={TIMES} value={time?.id} />
      <Choices question="When will you do it?" id={MOMENT} options={MOMENTS} value={moment?.id} />

      <div role="status">
        {ready ? (
          <p className={styles.plan}>
            {moment.cue}, I’ll {focus.daily[time.id]}.
          </p>
        ) : (
          <p className={styles.hint}>Choose one of each and your routine will appear here.</p>
        )}
      </div>

      {ready && (
        <>
          <dl className={styles.rest}>
            <div>
              <dt>On a terrible day</dt>
              <dd>{focus.tiny} That counts.</dd>
            </div>
            <div>
              <dt>Once a week</dt>
              <dd>{focus.weekly}</dd>
            </div>
            <div>
              <dt>Once a month</dt>
              <dd>{focus.monthly}</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            <button type="button" aria-pressed={doneToday} onClick={toggleToday}>
              I did it today
            </button>
            <span role="status">{cheer(days.length)}</span>
            <button type="button" className={styles.reset} onClick={reset}>Start again</button>
          </div>
          <p className={styles.note}>Your routine stays in this browser. Nobody else sees it.</p>
        </>
      )}
    </div>
  );
}
