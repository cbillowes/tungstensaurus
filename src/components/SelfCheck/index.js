import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { answer, clearAnswers, useAnswers } from '@site/src/lib/selfCheck';
import styles from './styles.module.css';

const LEVELS = [
  { value: 1, label: 'Not yet' },
  { value: 2, label: 'Getting there' },
  { value: 3, label: 'Got it' },
];

const Group = createContext(null);

/** Collects the items rendered inside a group, in page order. */
function useGroup() {
  const [items, setItems] = useState([]);
  const register = useCallback((item) => {
    setItems((all) => [...all, item]);
    return () => setItems((all) => all.filter((other) => other !== item));
  }, []);
  const context = useMemo(() => ({ items, register }), [items, register]);
  return context;
}

function useItem(id, name) {
  const { register } = useContext(Group);
  useEffect(() => register({ id, name }), [register, id, name]);
}

/** Wraps every <Skill> and the <SkillResults> that sums them up. */
export function SkillCheck({ children }) {
  return <Group.Provider value={useGroup()}>{children}</Group.Provider>;
}

/** A skill the reader can rate. Its text is the skill's name. */
export function Skill({ id, children }) {
  const name = String(children).replace(/\.$/, '');
  const answers = useAnswers();
  useItem(id, name);

  return (
    <span className={styles.skill} id={`skill-${id}`} tabIndex={-1}>
      <strong>{children}</strong>
      <span className={styles.levels} role="radiogroup" aria-label={`Rate yourself: ${name}`}>
        {LEVELS.map(({ value, label }) => (
          <label key={value} data-level={value}>
            <input
              type="radio"
              name={`skill-${id}`}
              checked={answers[id] === value}
              onChange={() => answer(id, value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </span>
    </span>
  );
}

/**
 * Jumps to a skill. Not an <a href="#...">, because analytics records the hash
 * and that would reveal which skills the reader rated low.
 */
function SkillLink({ id, name }) {
  const jump = () => {
    const skill = document.getElementById(`skill-${id}`);
    skill.scrollIntoView();
    skill.focus({ preventScroll: true });
  };
  return (
    <button type="button" className={styles.link} onClick={jump}>
      {name}
    </button>
  );
}

function SkillLinks({ title, skills }) {
  if (!skills.length) return null;
  return (
    <div>
      <p className={styles.listTitle}>{title}</p>
      <ul>
        {skills.map(({ id, name }) => (
          <li key={id}>
            <SkillLink id={id} name={name} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillResults() {
  const { items } = useContext(Group);
  const answers = useAnswers();
  const [pickId, setPickId] = useState(null);

  const at = (level) => items.filter(({ id }) => answers[id] === level);
  const [cold, warm, hot] = LEVELS.map(({ value }) => at(value));
  const rated = cold.length + warm.length + hot.length;
  const gaps = cold.length ? cold : warm;
  const pick = [...cold, ...warm].find(({ id }) => id === pickId);

  const pickOne = () => {
    const fresh = gaps.filter(({ id }) => id !== pickId);
    const pool = fresh.length ? fresh : gaps;
    setPickId(pool[Math.floor(Math.random() * pool.length)].id);
  };

  return (
    <div className={styles.results}>
      <div className={styles.strip} aria-hidden="true">
        {items.map(({ id }) => (
          <span key={id} data-level={answers[id]} />
        ))}
      </div>

      {rated === 0 ? (
        <p>Nothing here yet. Rate a few skills above and your gaps will show up.</p>
      ) : (
        <>
          <p>
            <strong>{rated} of {items.length} rated.</strong>{' '}
            {gaps.length > 0
              ? 'Nobody has a full row, so pick one gap and leave the rest for later.'
              : rated === items.length
                ? 'All of them? Impressive. Now ask a colleague to rate you too.'
                : 'No gaps so far. Suspicious. Keep going.'}
          </p>
          <div className={styles.lists}>
            <SkillLinks title="Not yet" skills={cold} />
            <SkillLinks title="Getting there" skills={warm} />
          </div>
        </>
      )}

      <p aria-live="polite" className={styles.pick}>
        {pick && (
          <>Start with <SkillLink {...pick} />.</>
        )}
      </p>

      {rated > 0 && (
        <div className={styles.actions}>
          {gaps.length > 0 && (
            <button type="button" className={styles.primary} onClick={pickOne}>
              {pick ? 'Pick another' : 'Pick one for me'}
            </button>
          )}
          <button type="button" onClick={() => clearAnswers(items.map(({ id }) => id))}>
            Clear my ratings
          </button>
        </div>
      )}
      <p className={styles.note}>Your answers stay in this browser. Nobody else sees them.</p>
    </div>
  );
}

/** Wraps a list of <Check> items and counts the ticked ones. */
export function Checklist({ counted, done, children }) {
  const group = useGroup();
  const answers = useAnswers();
  const ids = group.items.map(({ id }) => id);
  const ticked = ids.filter((id) => answers[id]).length;

  return (
    <Group.Provider value={group}>
      <div className={styles.checklist}>
        {children}
        {ids.length > 0 && (
          <div className={styles.tally}>
            <span role="status">
              <strong>{ticked} of {ids.length}</strong> {counted}.
              {ticked === ids.length && ` ${done}`}
            </span>
            {ticked > 0 && (
              <button type="button" onClick={() => clearAnswers(ids)}>Clear</button>
            )}
          </div>
        )}
      </div>
    </Group.Provider>
  );
}

export function Check({ id, children }) {
  const answers = useAnswers();
  useItem(id);
  return (
    <label className={styles.check}>
      <input
        type="checkbox"
        checked={Boolean(answers[id])}
        onChange={(event) => answer(id, event.target.checked)}
      />
      <span>{children}</span>
    </label>
  );
}
