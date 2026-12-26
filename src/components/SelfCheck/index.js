import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { answer, clearAnswers, useAnswers } from '@site/src/lib/selfCheck';
import styles from './styles.module.css';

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

function useItem(id, name, next) {
  const { register } = useContext(Group);
  useEffect(() => register({ id, name, next }), [register, id, name, next]);
}

// Not the bare id: that held a 1 to 3 rating in an earlier version of the page.
const chosenKey = (id) => `work-on-${id}`;

/** Wraps every <Skill> and the <SkillResults> that lists the chosen ones. */
export function SkillCheck({ children }) {
  return (
    <Group.Provider value={useGroup()}>
      <div className={styles.skills}>{children}</div>
    </Group.Provider>
  );
}

/**
 * A skill the reader can choose to work on. Its children describe it, and
 * `next` is something small to try, shown once it's chosen.
 */
export function Skill({ id, name, next, children }) {
  const chosen = Boolean(useAnswers()[chosenKey(id)]);
  useItem(id, name, next);

  return (
    <div className={styles.skill} id={`skill-${id}`} tabIndex={-1} data-chosen={chosen}>
      <div>
        <strong>{name}</strong>
        <div>{children}</div>
        {chosen && <div className={styles.next}><strong>Try this:</strong> {next}</div>}
      </div>
      <button
        type="button"
        aria-label={chosen ? `On my list: ${name}. Remove it` : `Work on this: ${name}`}
        onClick={() => answer(chosenKey(id), !chosen)}
      >
        {chosen ? 'On my list' : 'Work on this'}
      </button>
    </div>
  );
}

/**
 * Jumps to a skill. Not an <a href="#...">, because analytics records the hash
 * and that would reveal which skills the reader wants to work on.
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

/** The skills the reader chose, each with something small to try. */
export function SkillResults() {
  const { items } = useContext(Group);
  const answers = useAnswers();
  const [done, setDone] = useState(null);
  const status = useRef(null);
  const chosen = items.filter(({ id }) => answers[chosenKey(id)]);

  const surprise = () => {
    const { id } = items[Math.floor(Math.random() * items.length)];
    answer(chosenKey(id), true);
    setDone(null);
  };

  const finish = ({ id, name }) => {
    clearAnswers([chosenKey(id)]);
    setDone(name);
    // The button that was pressed is about to disappear.
    status.current.focus({ preventScroll: true });
  };

  return (
    <div className={styles.results}>
      <p role="status" ref={status} tabIndex={-1} className={styles.status}>
        {done && <><strong>Nice work.</strong> “{done}” is off your list. </>}
        {chosen.length === 0 && !done &&
          'Nothing here yet. Choose “Work on this” beside a skill above, or let me pick.'}
        {chosen.length > 3 &&
          `That’s ${chosen.length} skills. Ambitious! Start with one and let the rest wait.`}
      </p>

      {chosen.length > 0 ? (
        <ul className={styles.chosen}>
          {chosen.map((item) => (
            <li key={item.id}>
              <div>
                <SkillLink {...item} />
                <div>{item.next}</div>
              </div>
              <button type="button" aria-label={`Done: ${item.name}`} onClick={() => finish(item)}>
                Done
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={surprise}>
            Pick one for me
          </button>
        </div>
      )}
      <p className={styles.note}>Your list stays in this browser. Nobody else sees it.</p>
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

/** Wraps every <Expectation> and the <ExampleNotes> that gathers them up. */
export function Examples({ children }) {
  return <Group.Provider value={useGroup()}>{children}</Group.Provider>;
}

/** Something people expect, with room for the reader's own example of it. */
export function Expectation({ id, name, children }) {
  const text = useAnswers()[id] ?? '';
  const [open, setOpen] = useState(false);
  useItem(id, name);

  return (
    <div className={styles.expectation} id={`skill-${id}`} tabIndex={-1}>
      {children}
      {open || text ? (
        <label className={styles.example}>
          <span>Your example</span>
          <textarea
            rows={2}
            autoFocus={open}
            value={text}
            placeholder="What you did, and what changed because of it"
            // Stays open if the reader empties it while typing.
            onFocus={() => setOpen(true)}
            onChange={(event) => answer(id, event.target.value)}
          />
        </label>
      ) : (
        <button
          type="button"
          className={styles.add}
          aria-label={`Add my example: ${name}`}
          onClick={() => setOpen(true)}
        >
          Add my example
        </button>
      )}
    </div>
  );
}

export function ExampleNotes() {
  const { items } = useContext(Group);
  const answers = useAnswers();
  const [copied, setCopied] = useState(null);

  const textOf = ({ id }) => (answers[id] ?? '').trim();
  const written = items.filter(textOf);
  const missing = items.filter((item) => !textOf(item));
  const notes = [
    ...written.map((item) => `${item.name}\n${textOf(item)}`),
    missing.length > 0 &&
      `Where I'd like more experience\n${missing.map(({ name }) => `- ${name}`).join('\n')}`,
  ].filter(Boolean).join('\n\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(notes);
      setCopied({ notes, message: 'Copied. Paste it into your next one-to-one.' });
    } catch {
      setCopied({ notes, message: 'Your browser blocked the copy. Select the notes above instead.' });
    }
  };

  const clear = () => {
    if (window.confirm('Delete all the examples you wrote on this page?')) {
      clearAnswers(items.map(({ id }) => id));
    }
  };

  return (
    <div className={styles.results}>
      {written.length === 0 ? (
        <p>Nothing here yet. Add an example to any expectation above and it will show up.</p>
      ) : (
        <>
          <p>
            <strong>{written.length} of {items.length} have an example.</strong>{' '}
            {missing.length > 0
              ? 'The rest are your shopping list, not your failings.'
              : 'That’s a very strong case. Go and have the conversation.'}
          </p>
          <dl className={styles.notes}>
            {written.map((item) => (
              <div key={item.id}>
                <dt><SkillLink {...item} /></dt>
                <dd>{textOf(item)}</dd>
              </div>
            ))}
          </dl>
          <SkillLinks title="Still looking for an example" skills={missing} />
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={copy}>
              Copy my notes
            </button>
            <button type="button" onClick={clear}>Clear my examples</button>
          </div>
        </>
      )}
      <p role="status" className={styles.copied}>
        {copied?.notes === notes && copied.message}
      </p>
      <p className={styles.note}>Your examples stay in this browser. Nobody else sees them.</p>
    </div>
  );
}
