import { useState } from 'react';
import Link from '@docusaurus/Link';
import Choices from '@site/src/components/Choices';
import styles from '../Paradigms/styles.module.css';

const BASE = '/docs/skills/system-design/design-patterns/gang-of-four';

/** [page, name, the problem it solves] for each family. */
const FAMILIES = {
  creational: [
    ['builder', 'Builder', 'My constructor takes eleven arguments'],
    ['factory-method', 'Factory Method', 'I only know which class I need while it’s running'],
    ['abstract-factory', 'Abstract Factory', 'I need a set of things that match'],
    ['prototype', 'Prototype', 'I want one like that, but slightly different'],
    ['singleton', 'Singleton', 'There must only be one of these'],
  ],
  structural: [
    ['adapter', 'Adapter', 'These two things don’t fit together'],
    ['facade', 'Facade', 'This is too complicated to use'],
    ['decorator', 'Decorator', 'I want to add something without touching the original'],
    ['proxy', 'Proxy', 'It’s slow, far away or not for everyone'],
    ['composite', 'Composite', 'It’s a tree, and I treat leaves and branches differently'],
    ['bridge', 'Bridge', 'I need a class for every combination of two things'],
    ['flyweight', 'Flyweight', 'I have a million of these, and no memory left'],
  ],
  behavioral: [
    ['strategy', 'Strategy', 'There are several ways to do this'],
    ['observer', 'Observer', 'Others want to know when this changes'],
    ['state', 'State', 'What it can do depends on what has happened to it'],
    ['chain-of-responsibility', 'Chain of Responsibility', 'A request has to pass several checks'],
    ['command', 'Command', 'People want an undo button'],
    ['memento', 'Memento', 'I want to go back to exactly how it was'],
    ['mediator', 'Mediator', 'Everything here affects everything else'],
    ['template-method', 'Template Method', 'The steps are the same, except for one'],
    ['iterator', 'Iterator', 'It’s too much to load at once'],
    ['interpreter', 'Interpreter', 'People want to write their own rules'],
    ['visitor', 'Visitor', 'I keep adding new jobs for the same few types'],
  ],
};

/** Finds a pattern by the problem you have, instead of by its name. */
export default function Finder() {
  const [family, setFamily] = useState('structural');
  const [page, setPage] = useState('adapter');
  const problems = FAMILIES[family];
  const [, name] = problems.find(([id]) => id === page);

  const pickFamily = (next) => {
    setFamily(next);
    setPage(FAMILIES[next][0][0]);
  };

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Find a pattern for your problem</p>
      <Choices
        label="The trouble is with"
        options={[
          { value: 'creational', label: 'Making things' },
          { value: 'structural', label: 'Fitting things together' },
          { value: 'behavioral', label: 'Who does what, and when' },
        ]}
        value={family}
        onChange={pickFamily}
      />
      <Choices
        label="It sounds like this"
        options={problems.map(([value, , label]) => ({ value, label }))}
        value={page}
        onChange={setPage}
      />
      <div aria-live="polite" className={styles.result}>
        <p className={styles.row}>
          Have a look at <Link to={`${BASE}/${family}-patterns/${page}`}>{name}</Link>
        </p>
        <p>If an <code>if</code> or a plain function solves it too, take that one.</p>
      </div>
    </div>
  );
}
