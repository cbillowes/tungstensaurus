import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import { balance } from './sums';
import styles from './styles.module.css';

const METHODS = [
  { value: 'turns', label: 'Take turns' },
  { value: 'least', label: 'Least busy' },
];
const THIRD = [
  { value: 'healthy', label: 'Healthy' },
  { value: 'slow', label: 'Slow' },
  { value: 'broken', label: 'Broken' },
];
const CHECKS = [
  { value: false, label: 'Off' },
  { value: true, label: 'On' },
];

function explain({ method, third, checks }, sent) {
  if (third === 'healthy') {
    return 'Everyone gets a fair share. On a good day, nearly any method will do.';
  }
  if (third === 'slow') {
    const share =
      method === 'turns'
        ? `Server C keeps getting its turn, so ${sent} people wait five times as long.`
        : `Server C is still busy, so it gets less work. Only ${sent} people wait.`;
    return checks
      ? `${share} The health check didn’t help: slow isn’t down, so C passes.`
      : share;
  }
  if (checks) return 'The health check fails, so Server C is taken out. Nobody gets an error, and A and B work harder.';
  return method === 'turns'
    ? `${sent} people get an error, because nobody told the balancer that Server C is broken.`
    : `${sent} people get an error. Failing is quick, so Server C always looks like the least busy one. The cleverer method made it worse!`;
}

/** Sends 60 requests to three servers and shows where they went. */
export default function Balancer() {
  const [setup, setSetup] = useState({ method: 'turns', third: 'healthy', checks: false });
  const { total, servers } = balance(setup);
  const change = (key) => (value) => setSetup({ ...setup, [key]: value });

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Share {total} requests between three servers</p>
      <Choices label="How to choose a server" options={METHODS} value={setup.method} onChange={change('method')} />
      <Choices label="Server C is" options={THIRD} value={setup.third} onChange={change('third')} />
      <Choices label="Health checks" options={CHECKS} value={setup.checks} onChange={change('checks')} />

      <div className={styles.bars}>
        {servers.map(({ name, sent }) => (
          <div key={name} data-state={name === 'C' ? setup.third : 'healthy'}>
            <span>Server {name}</span>
            <span className={styles.track}>
              <span style={{ width: `${(sent / total) * 100}%` }} />
            </span>
            <span>{sent}</span>
          </div>
        ))}
      </div>
      <p aria-live="polite" className={styles.verdict}>{explain(setup, servers[2].sent)}</p>
    </div>
  );
}
