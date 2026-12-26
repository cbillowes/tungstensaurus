import DocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { usePluginData } from '@docusaurus/useGlobalData';
import { normalise } from '@site/src/lib/discovered';
import styles from './styles.module.css';

export default function DocBreadcrumbsWrapper(props) {
  const { pathname } = useLocation();
  const { elements, groups } = usePluginData('tungstensaurus-elements');
  const element = elements.find((e) => e.path === normalise(pathname));
  return (
    <>
      <DocBreadcrumbs {...props} />
      {element && (
        <div className={styles.element} data-group={element.group}>
          <Link to="/#elements" className={styles.tile} aria-label="Back to the periodic table">
            <span className={styles.number}>{element.number}</span>
            <span className={styles.symbol}>{element.symbol}</span>
          </Link>
          <p className={styles.meta}>
            {groups.find((g) => g.id === element.group).label}
            <span>{element.stub ? 'Not written yet' : `${element.minutes} min read`}</span>
          </p>
        </div>
      )}
    </>
  );
}
