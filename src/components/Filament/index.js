import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { withCampaign } from '@site/src/lib/campaign';
import { coil } from './coil';
import { heatAt, noteAt, MAX, MELTING, OPERATING, ROOM } from './heat';
import styles from './styles.module.css';

const SPARKS = Array.from({ length: 14 }, (_, i) => ({
  '--x': `${Math.round(Math.cos(i * 2.4) * (50 + ((i * 37) % 90)))}px`,
  '--y': `${90 + ((i * 53) % 170)}px`,
  '--delay': `${(i * 23) % 140}ms`,
}));

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Half({ side, paths }) {
  return (
    <g className={styles[side]}>
      <path className={styles.back} d={paths.back} />
      <path className={styles.front} d={paths.front} />
    </g>
  );
}

function Coil() {
  return (
    <>
      <Half side="left" paths={coil[0]} />
      <Half side="right" paths={coil[1]} />
    </>
  );
}

export default function Filament() {
  const { siteConfig } = useDocusaurusContext();
  const [temperature, setTemperature] = useState(ROOM);
  const [melted, setMelted] = useState(false);
  const frame = useRef(0);
  const slider = useRef(null);
  const replace = useRef(null);

  const warmUp = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (reducedMotion()) {
      setTemperature(OPERATING);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(Math.max((now - start) / 2200, 0), 1);
      setTemperature(Math.round(ROOM + (OPERATING - ROOM) * (1 - (1 - k) ** 3)));
      if (k < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    warmUp();
    return () => cancelAnimationFrame(frame.current);
  }, [warmUp]);

  useEffect(() => {
    if (melted) replace.current?.focus({ preventScroll: true });
  }, [melted]);

  const onHeat = (event) => {
    cancelAnimationFrame(frame.current);
    const next = Number(event.target.value);
    setTemperature(next);
    if (next >= MELTING) setMelted(true);
  };

  const onReplace = () => {
    setMelted(false);
    warmUp();
    requestAnimationFrame(() => slider.current?.focus({ preventScroll: true }));
  };

  const { wire, glow } = heatAt(temperature);
  const note = melted
    ? 'Even tungsten burns out. Take a break, then try again.'
    : noteAt(temperature);

  return (
    <header
      className={clsx(styles.hero, melted && styles.melted)}
      style={{ '--wire': wire, '--glow': melted ? 0 : glow }}
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Heading as="h1" className={styles.title}>
            {siteConfig.themeConfig.navbar.title}
          </Heading>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} to="/docs/quest/introduction">
              Start the quest
            </Link>
            <Link className={styles.secondary} href={withCampaign('https://roadmap.sh', 'homepage')}>
              Not my career path
            </Link>
          </div>
        </div>

        <div className={styles.lamp}>
          <svg viewBox="0 -60 520 440" className={styles.svg} aria-hidden="true">
            <g className={styles.leads}>
              <path d="M40 40V-400M480 40V-400" />
              <path className={styles.support} d="M260 146V-400" />
            </g>
            <g className={styles.halo}><Coil /></g>
            <g><Coil /></g>
          </svg>
          {melted && (
            <div className={styles.sparks} aria-hidden="true">
              {SPARKS.map((style, i) => <i key={i} style={style} />)}
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <label htmlFor="filament-temperature" className={styles.readout}>
            <span className={styles.srOnly}>Filament temperature</span>
            {melted ? 'Melted' : `${temperature.toLocaleString('en')} °C`}
          </label>
          <div className={styles.dial}>
            <input
              ref={slider}
              id="filament-temperature"
              className={styles.slider}
              type="range"
              min={ROOM}
              max={MAX}
              step="10"
              value={temperature}
              disabled={melted}
              aria-valuetext={`${temperature} degrees Celsius. ${note}`}
              onChange={onHeat}
            />
            <p className={styles.note} role={melted ? 'status' : undefined}>
              {note}
              {melted && (
                <button ref={replace} type="button" className={styles.replace} onClick={onReplace}>
                  Replace the filament
                </button>
              )}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
