import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import styles from './styles.module.css';

const TASKS = ['Phone', 'Laptop'];
const AMOUNT = 80;
const LOCK = [
  { value: false, label: 'No rules' },
  { value: true, label: 'One at a time' },
];
// Each task reads the balance (seen), then takes the money (done).
const start = () => ({ balance: 100, tasks: TASKS.map(() => ({ seen: null, done: null })) });

function advance({ balance, tasks }, index) {
  const task = tasks[index];
  const next =
    task.seen === null
      ? { ...task, seen: balance }
      : { ...task, done: task.seen >= AMOUNT ? 'paid' : 'refused' };
  return {
    balance: next.done === 'paid' ? task.seen - AMOUNT : balance,
    tasks: tasks.map((other, i) => (i === index ? next : other)),
  };
}

const buttonText = ({ seen, done }) => {
  if (done) return done === 'paid' ? `Took out ${AMOUNT}` : 'Refused';
  return seen === null ? 'Read the balance' : `It said ${seen}. Take out ${AMOUNT}`;
};

function verdict({ balance, tasks }) {
  if (tasks.some(({ done }) => !done)) {
    return 'Two withdrawals of 80, and only 100 in the account. You decide who goes next. Can you get both through?';
  }
  if (tasks.every(({ done }) => done === 'paid')) {
    return `You did it! ${AMOUNT * 2} came out of an account with 100, and the balance says ${balance}. Both read it before either one changed it. That’s a race condition.`;
  }
  return 'One got the money and the other was refused, as it should be. The second one read the balance after the first had finished. Start again and mix the order up.';
}

/** Two overlapping withdrawals. The reader chooses the order of their steps. */
export default function Race() {
  const [state, setState] = useState(start);
  const [locked, setLocked] = useState(false);
  const { balance, tasks } = state;
  const busy = tasks.findIndex(({ seen, done }) => seen !== null && !done);

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Rob a bank with good timing</p>
      <Choices
        label="The bank’s rule"
        options={LOCK}
        value={locked}
        onChange={(value) => {
          setLocked(value);
          setState(start());
        }}
      />
      <p className={styles.row}>Balance: {balance}</p>
      <div className={styles.tasks}>
        {TASKS.map((name, i) => {
          const waiting = locked && busy !== -1 && busy !== i;
          return (
            <div key={name}>
              <p className={styles.label}>{name}</p>
              <button
                type="button"
                disabled={Boolean(tasks[i].done) || waiting}
                onClick={() => setState(advance(state, i))}
              >
                {waiting && !tasks[i].done ? 'Waiting its turn' : buttonText(tasks[i])}
              </button>
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className={styles.result}>{verdict(state)}</p>
      <button type="button" className={styles.primary} onClick={() => setState(start())}>Start again</button>
    </div>
  );
}
