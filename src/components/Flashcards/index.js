import { useRef, useState } from 'react';
import { CARDS } from './cards';
import styles from './styles.module.css';

/** Questions to answer from memory. The ones the reader missed become a study list. */
export default function Flashcards() {
  // The cards in this round. A second round holds only the missed ones.
  const [deck, setDeck] = useState(CARDS);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [missed, setMissed] = useState([]);
  const heading = useRef(null);
  const answer = useRef(null);

  const card = deck[index];

  // Each of these removes the button that was pressed, so move focus somewhere useful.
  const show = () => {
    setShown(true);
    answer.current.focus({ preventScroll: true });
  };

  const mark = (knewIt) => {
    if (!knewIt) setMissed([...missed, card]);
    setShown(false);
    setIndex(index + 1);
    heading.current.focus({ preventScroll: true });
  };

  const start = (cards) => {
    setDeck(cards);
    setIndex(0);
    setMissed([]);
    heading.current.focus({ preventScroll: true });
  };

  return (
    <div className={styles.card}>
      <p className={styles.count}>
        {card ? `Card ${index + 1} of ${deck.length}: ${card.topic}` : 'All done'}
      </p>
      <p className={styles.question} ref={heading} tabIndex={-1}>
        {card && card.question}
        {!card && missed.length === 0 && 'You knew them all. Now explain one to somebody else, which is the harder version.'}
        {!card && missed.length > 0 &&
          `You knew ${deck.length - missed.length} of ${deck.length}. Here’s your study list:`}
      </p>

      <div ref={answer} tabIndex={-1} className={styles.answer}>
        {card && shown && (
          <>
            <p>{card.answer}</p>
            <p><strong>In your language:</strong> {card.next}</p>
          </>
        )}
      </div>

      {!card && missed.length > 0 && (
        <ul className={styles.missed}>
          {missed.map(({ topic, next }) => (
            <li key={topic}><strong>{topic}.</strong> {next}</li>
          ))}
        </ul>
      )}

      <div className={styles.actions}>
        {card && !shown && (
          <button type="button" className={styles.primary} onClick={show}>Show the answer</button>
        )}
        {card && shown && (
          <>
            <button type="button" className={styles.primary} onClick={() => mark(true)}>I knew it</button>
            <button type="button" onClick={() => mark(false)}>Not yet</button>
          </>
        )}
        {!card && missed.length > 0 && (
          <button type="button" className={styles.primary} onClick={() => start(missed)}>
            Try the ones I missed
          </button>
        )}
        {!card && <button type="button" onClick={() => start(CARDS)}>Start again</button>}
      </div>
    </div>
  );
}
