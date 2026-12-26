import { useEffect, useRef } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

const ORIGIN = 'https://utteranc.es';

/**
 * Comments stored as GitHub issues, one per page, matched on the page's path.
 * Give it a key that changes with the page, so each page loads its own.
 */
export default function Comments() {
  const { organizationName, projectName } = useDocusaurusContext().siteConfig;
  const { colorMode } = useColorMode();
  const theme = colorMode === 'dark' ? 'github-dark' : 'github-light';
  const repo = `${organizationName}/${projectName}`;
  const container = useRef(null);
  const latestTheme = useRef(theme);
  const shownTheme = useRef(null);
  const ready = useRef(false);

  const syncTheme = () => {
    if (!ready.current || shownTheme.current === latestTheme.current) return;
    shownTheme.current = latestTheme.current;
    container.current
      ?.querySelector('iframe')
      ?.contentWindow.postMessage({ type: 'set-theme', theme: latestTheme.current }, ORIGIN);
  };

  useEffect(() => {
    const parent = container.current;
    // The frame loads lazily and can't hear a theme change until it has. Its
    // first message says that it's listening.
    const onMessage = ({ origin, source }) => {
      if (origin !== ORIGIN || source !== parent.querySelector('iframe')?.contentWindow) return;
      ready.current = true;
      syncTheme();
    };
    window.addEventListener('message', onMessage);

    shownTheme.current = latestTheme.current;
    const script = document.createElement('script');
    script.src = `${ORIGIN}/client.js`;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('repo', repo);
    script.setAttribute('issue-term', 'pathname');
    script.setAttribute('theme', latestTheme.current);
    parent.append(script);

    return () => {
      window.removeEventListener('message', onMessage);
      ready.current = false;
      parent.replaceChildren();
    };
  }, [repo]);

  // Restyle the open frame rather than reload it, which would lose a draft.
  useEffect(() => {
    latestTheme.current = theme;
    syncTheme();
  }, [theme]);

  return (
    <section className={styles.comments} aria-labelledby="comments">
      <h2 id="comments">Comments</h2>
      <div ref={container} />
    </section>
  );
}
