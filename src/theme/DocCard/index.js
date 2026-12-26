import DocCard from '@theme-original/DocCard';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import { normalise, useDiscovered } from '@site/src/lib/discovered';
import styles from './styles.module.css';

/** The page's tile from the periodic table, which stays hot once it's read. */
function Tile({ element, read }) {
  return (
    <span className={styles.tile} data-read={read} aria-hidden="true">
      <span className={styles.number}>{element.number}</span>
      <span className={styles.symbol}>{element.symbol}</span>
    </span>
  );
}

/** A page's picture and its tile. */
function ElementCard({ element }) {
  const read = useDiscovered().includes(element.path);
  return (
    <Link to={element.path} className={`card ${styles.card}`} data-group={element.group}>
      <img src={useBaseUrl(element.cover)} alt="" width="1000" height="1000" loading="lazy" />
      <div className={styles.body}>
        <div className={styles.head}>
          <Tile element={element} read={read} />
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

/** The pages in a category and in the categories inside it, as [{ label, elements }]. */
function sectionsOf(category, find) {
  const own = category.items.filter((item) => item.type === 'link').map(find).filter(Boolean);
  return [
    ...(own.length ? [{ label: category.label, href: category.href, elements: own }] : []),
    ...category.items
      .filter((item) => item.type === 'category')
      .flatMap((item) => sectionsOf(item, find)),
  ];
}

/** A category's picture, with a tile for every page in it. */
function GroupCard({ category, sections }) {
  const read = useDiscovered();
  const [{ elements: [first] }] = sections;
  return (
    <div className={`card ${styles.group}`} data-group={first.group}>
      <img src={useBaseUrl(first.cover)} alt="" width="1000" height="1000" loading="lazy" />
      <div className={styles.body}>
        <Heading as="h2" className={styles.name}>
          <Link to={category.href}>{category.label}</Link>
        </Heading>
        <p className={styles.description}>{category.description ?? first.description}</p>
        {sections.map(({ label, href, elements }) => (
          <div key={href} className={styles.section}>
            {label !== category.label && (
              <Heading as="h3" className={styles.sectionName}>
                <Link to={href}>{label}</Link>
              </Heading>
            )}
            <ul className={styles.pages}>
              {elements.map((element) => (
                <li key={element.path}>
                  <Link to={element.path}>
                    <Tile element={element} read={read.includes(element.path)} />
                    {element.name.endsWith(': introduction') ? 'Introduction' : element.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DocCardWrapper(props) {
  const { elements } = usePluginData('tungstensaurus-elements');
  const { item } = props;
  const find = ({ href }) => elements.find((e) => e.cover && e.path === normalise(href));

  if (item.type === 'category') {
    const sections = sectionsOf(item, find);
    if (sections.length) return <GroupCard category={item} sections={sections} />;
  } else {
    const element = find(item);
    if (element) return <ElementCard element={element} />;
  }
  return <DocCard {...props} />;
}
