import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import { capacity } from './sums';
import styles from './styles.module.css';

const number = new Intl.NumberFormat('en', { maximumSignificantDigits: 2 });
const options = (values) => values.map((value) => ({ value, label: value.toLocaleString('en') }));
const PEOPLE = options([1_000, 100_000, 1_000_000, 10_000_000]);
const REQUESTS = options([10, 50, 200]);
const PEAK = [2, 5, 20].map((value) => ({ value, label: `${value} times` }));
const PER_SERVER = options([50, 200, 1_000]);

function advise(servers) {
  if (servers <= 2) return 'One would do, and the other is there for when it doesn’t. Go and build features.';
  if (servers <= 10) return 'That’s a perfectly ordinary system. A load balancer and a well-behaved database will take you a long way.';
  if (servers <= 50) return 'The servers are the easy part. Ask what all of them do to one database at the same moment.';
  return 'Before you buy those, find out what each request is doing. Halving the work is cheaper than doubling the servers.';
}

/** Rough sums, from people per day to servers at the busiest moment. */
export default function Capacity() {
  const [setup, setSetup] = useState({ people: 100_000, requests: 50, peak: 5, perServer: 200 });
  const { average, busiest, servers } = capacity(setup);
  const change = (key) => (value) => setSetup({ ...setup, [key]: value });

  return (
    <div className={styles.card}>
      <p className={styles.heading}>How many servers do you really need?</p>
      <Choices label="People a day" options={PEOPLE} value={setup.people} onChange={change('people')} />
      <Choices label="Requests each" options={REQUESTS} value={setup.requests} onChange={change('requests')} />
      <Choices label="The busiest moment is this much above average" options={PEAK} value={setup.peak} onChange={change('peak')} />
      <Choices label="Requests a second that one server can handle" options={PER_SERVER} value={setup.perServer} onChange={change('perServer')} />
      <p aria-live="polite" className={styles.verdict}>
        <strong>About {number.format(servers)} servers, including a spare.</strong> That’s{' '}
        {number.format(average)} requests a second on average, and {number.format(busiest)} at the
        busiest. {advise(servers)}
      </p>
    </div>
  );
}
