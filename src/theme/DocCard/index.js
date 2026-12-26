import DocCard from '@theme-original/DocCard';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import { normalise, useDiscovered } from '@site/src/lib/discovered';
import styles from './styles.module.css';

/** A page's picture and its tile from the periodic table, which stays hot once it's read. */
function ElementCard({ element }) {
  const read = useDiscovered().includes(element.path);
  return (
    <Link to={element.path} className={`card ${styles.card}`} data-group={element.group}>
      <img src={useBaseUrl(element.cover)} alt="" width="1000" height="1000" loading="lazy" />
      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.tile} data-read={read} aria-hidden="true">
            <span className={styles.number}>{element.number}</span>
            <span className={styles.symbol}>{element.symbol}</span>
          </span>
          <div>
            <Heading as="h2" className={styles.name}>{element.name}</Heading>
            <p className={styles.meta}>
              {element.minutes} min read{read && ', discovered'}
            </p>
          </div>
        </div>
        <p className={styles.description}>{element.description}</p>
      </div>
    </Link>
  );
}

export default function DocCardWrapper(props) {
  const { elements } = usePluginData('tungstensaurus-elements');
  const { item } = props;
  const element =
    item.type === 'link' && elements.find((e) => e.path === normalise(item.href));
  return element?.cover ? (
    <ElementCard element={element} />
  ) : (
    <DocCard {...props} />
  );
}
