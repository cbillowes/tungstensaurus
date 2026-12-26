import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import styles from '../Paradigms/styles.module.css';

/**
 * A small model of a pattern that readers can poke at.
 *
 * start: the first state
 * controls: any of these, shown in order
 *   { label, key, options: [[value, label]] }  one choice, kept in state[key]
 *   { label, toggles: [[key, label]] }         checkboxes, each kept in state[key]
 *   { actions: [[label, (state) => changes]] } buttons that change the state
 * show(state): { code: [lines], note }, where the last line of code is the answer
 */
export default function Demo({ heading, start = {}, controls, show }) {
  const [state, setState] = useState(start);
  const change = (changes) => setState((now) => ({ ...now, ...changes }));
  const { code, note } = show(state);

  return (
    <div className={styles.card}>
      <p className={styles.heading}>{heading}</p>
      {controls.map(({ label, key, options, toggles, actions }) => {
        if (options) {
          return (
            <Choices
              key={key}
              label={label}
              options={options.map(([value, text]) => ({ value, label: text }))}
              value={state[key]}
              onChange={(value) => change({ [key]: value })}
            />
          );
        }
        if (toggles) {
          return (
            <div key={label} className={styles.checks} role="group" aria-label={label}>
              {toggles.map(([id, text]) => (
                <label key={id}>
                  <input
                    type="checkbox"
                    checked={state[id]}
                    onChange={() => change({ [id]: !state[id] })}
                  />
                  {text}
                </label>
              ))}
            </div>
          );
        }
        return (
          <div key="actions" className={styles.actions}>
            {actions.map(([text, run]) => (
              <button key={text} type="button" onClick={() => setState((now) => ({ ...now, ...run(now) }))}>
                {text}
              </button>
            ))}
            <button type="button" onClick={() => setState(start)}>Start again</button>
          </div>
        );
      })}
      <div aria-live="polite" className={styles.result}>
        {code.length > 0 && (
          <pre className={styles.code}>
            {code.map((line, i) => (
              <span key={i} data-current={i === code.length - 1}>{line}</span>
            ))}
          </pre>
        )}
        <p>{note}</p>
      </div>
    </div>
  );
}
