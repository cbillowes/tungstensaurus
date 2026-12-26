import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import styles from './styles.module.css';

const LENGTH = [
  { value: 'short', label: 'Seconds' },
  { value: 'long', label: 'Many minutes or hours' },
];
const TRAFFIC = [
  { value: 'steady', label: 'All day' },
  { value: 'spiky', label: 'In bursts, or hardly ever' },
];
const NEEDS = [
  { value: 'ordinary', label: 'Nothing special' },
  { value: 'special', label: 'A GPU, or odd software' },
];
const TEAM = [
  { value: 'none', label: 'Whoever’s around' },
  { value: 'platform', label: 'A platform team' },
];

function suggest({ length, traffic, needs, team }) {
  if (needs === 'special') {
    return {
      name: 'A virtual machine',
      why: 'You choose the hardware and what’s installed on it. You also get to update it, forever. If you only need a GPU to run someone else’s AI model, renting the model by the request is usually less work.',
    };
  }
  if (length === 'long') {
    return traffic === 'spiky'
      ? { name: 'A container that runs as a job', why: 'It starts, does the work, stops and stops costing money. Functions usually have a time limit, and you’d find it at 99%.' }
      : { name: 'Container workers reading from a queue', why: 'Work waits its turn and survives a restart. Add workers when the queue gets long.' };
  }
  if (traffic === 'spiky') {
    return { name: 'Functions', why: 'You pay when they run and nothing when they don’t. The first request after a quiet spell can be slow, so check that nobody’s waiting on it.' };
  }
  return team === 'platform'
    ? { name: 'Containers on the platform team’s cluster', why: 'Steady work keeps it busy, and somebody already looks after it. Bring them biscuits.' }
    : { name: 'A managed container service', why: 'You hand over a container and it keeps copies running. You get most of the benefits of a cluster without having to own one.' };
}

/** Four questions and a sensible first guess at where to run something. */
export default function WhereToRun() {
  const [setup, setSetup] = useState({ length: 'short', traffic: 'steady', needs: 'ordinary', team: 'none' });
  const { name, why } = suggest(setup);
  const change = (key) => (value) => setSetup({ ...setup, [key]: value });

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Where should it run?</p>
      <Choices label="Each piece of work takes" options={LENGTH} value={setup.length} onChange={change('length')} />
      <Choices label="Work arrives" options={TRAFFIC} value={setup.traffic} onChange={change('traffic')} />
      <Choices label="It needs" options={NEEDS} value={setup.needs} onChange={change('needs')} />
      <Choices label="Looked after by" options={TEAM} value={setup.team} onChange={change('team')} />
      <p aria-live="polite" className={styles.verdict}>
        <strong>Start with: {name.charAt(0).toLowerCase() + name.slice(1)}.</strong> {why}
      </p>
    </div>
  );
}
