import Link from '@docusaurus/Link';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { ACCEPTED, DECLINED, setConsent, useConsent } from '@site/src/lib/consent';
import styles from './styles.module.css';

function Buttons() {
  return (
    <div className={styles.buttons}>
      <button type="button" onClick={() => setConsent(DECLINED)}>Decline</button>
      <button type="button" onClick={() => setConsent(ACCEPTED)}>Accept</button>
    </div>
  );
}

/** Asks once. Not in the static HTML, or it would flash for people who answered. */
export function CookieBanner() {
  const consent = useConsent();
  const isBrowser = useIsBrowser();
  if (!isBrowser || consent) return null;
  return (
    <section className={styles.banner} aria-label="Cookie notice">
      <p>
        May I use Google Analytics cookies to see which pages people read? Everything works
        either way. More in the <Link to="/privacy">privacy policy</Link>.
      </p>
      <Buttons />
    </section>
  );
}

const STATUS = {
  [ACCEPTED]: 'You accepted analytics cookies.',
  [DECLINED]: 'You declined analytics cookies.',
};

/** Shows the reader's answer and lets them change it. */
export function CookieChoice() {
  const consent = useConsent();
  return (
    <div className={styles.choice}>
      <p role="status">{STATUS[consent] ?? 'You haven’t chosen yet, so analytics is off.'}</p>
      <Buttons />
    </div>
  );
}
