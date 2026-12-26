import { useState } from 'react';
import { withCampaign } from '@site/src/lib/campaign';
import { GOALS, LANGUAGES } from './languages';
import styles from './styles.module.css';

/** Asks what the reader wants to build and suggests a few languages. */
export default function LanguagePicker() {
  const [picked, setPicked] = useState(null);

  return (
    <div className={styles.picker}>
      <div className={styles.goals} role="group" aria-label="What do you want to build?">
        {GOALS.map((goal) => (
          <button
            key={goal.goal}
            type="button"
            aria-pressed={goal === picked}
            onClick={() => setPicked(goal === picked ? null : goal)}
          >
            {goal.goal}
          </button>
        ))}
      </div>

      <p role="status" className={styles.advice}>
        {picked ? picked.advice : 'Choose one and I’ll suggest a few languages.'}
      </p>

      <ul className={styles.languages}>
        {picked?.languages.map((id) => {
          const { name, about, catch: snag, learn } = LANGUAGES[id];
          return (
            <li key={id}>
              <strong>{name}</strong>
              <p>{about}</p>
              <p><strong>The catch:</strong> {snag}</p>
              <a href={withCampaign(learn, 'quest', 'choose-language')}>Start learning {name}</a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
