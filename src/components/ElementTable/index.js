import { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { useHistory } from '@docusaurus/router';
import { usePluginData } from '@docusaurus/useGlobalData';
import { forgetAll, useDiscovered } from '@site/src/lib/discovered';
import { place } from './layout';
import styles from './styles.module.css';

const TUNGSTEN = {
  number: 74,
  symbol: 'W',
  name: 'Tungsten',
  path: '/docs/quest/introduction',
  group: 'tungsten',
};
const LEGENDS = [
  { title: 'Foundations', senior: false },
  { title: 'Senior', senior: true },
];
const HEAT_RADIUS = 2.6; // in tiles

const ARROWS = {
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
};

function describe(element, groups, isDiscovered) {
  if (element === TUNGSTEN) return 'You are here. Start the quest.';
  const { label } = groups.find((g) => g.id === element.group);
  if (element.stub) return `${label}. Not written yet, contributions welcome.`;
  return `${label}. ${element.minutes} min read${isDiscovered ? ', discovered' : ''}.`;
}

export default function ElementTable() {
  const { elements, groups } = usePluginData('tungstensaurus-elements');
  const discovered = useDiscovered();
  const history = useHistory();
  // Lets the build's broken link check know this id exists.
  useBrokenLinks().collectAnchor('elements');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState(null);
  const [active, setActive] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const search = useRef(null);
  const grid = useRef(null);
  const frame = useRef(0);

  const tiles = useMemo(
    () =>
      [...elements, TUNGSTEN]
        .sort((a, b) => a.number - b.number)
        .map((element) => ({ element, at: place(element.number) })),
    [elements],
  );
  const found = useMemo(() => new Set(discovered), [discovered]);
  const discoveredCount = elements.filter((e) => found.has(e.path)).length;

  const term = query.trim().toLowerCase();
  const filtering = Boolean(term || group);
  const matches = (e) =>
    (!group || e.group === group) &&
    (!term || e.name.toLowerCase().includes(term) || e.symbol.toLowerCase() === term);
  const matching = elements.filter(matches);

  // Press / anywhere on the page to search.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target.closest?.('input:not([type=range]), textarea, select, [contenteditable]')) return;
      event.preventDefault();
      search.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  // Heat spreads from the pointer into neighbouring tiles.
  const conduct = (x, y) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!grid.current) return;
      const boxes = [...grid.current.querySelectorAll('[data-tile]')].map((tile) => ({
        tile,
        box: tile.getBoundingClientRect(),
      }));
      boxes.forEach(({ tile, box }) => {
        const distance =
          x === null
            ? Infinity
            : Math.hypot(x - box.x - box.width / 2, y - box.y - box.height / 2) / box.width;
        const heat = Math.max(0, 1 - distance / HEAT_RADIUS) ** 1.5 * 0.7;
        tile.style.setProperty('--near', heat.toFixed(2));
      });
    });
  };

  const onArrow = (event) => {
    const step = ARROWS[event.key];
    const from = tiles.find(({ element }) => String(element.number) === event.target.dataset.tile);
    if (!step || !from) return;
    event.preventDefault();
    let [row, column] = from.at;
    let next;
    // Skip over the gaps in the table.
    do {
      row += step[0];
      column += step[1];
      next = tiles.find(({ at }) => at[0] === row && at[1] === column);
    } while (!next && row > 0 && row < 30 && column > 0 && column < 19);
    if (next) grid.current.querySelector(`[data-tile="${next.element.number}"]`).focus();
  };

  const surprise = () => {
    const written = elements.filter((e) => !e.stub);
    const fresh = written.filter((e) => !found.has(e.path));
    const pool = fresh.length ? fresh : written;
    history.push(pool[Math.floor(Math.random() * pool.length)].path);
  };

  const shown = active ?? (term && matching.length ? matching[0] : null);

  return (
    <section id="elements" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <Heading as="h2" className={styles.title}>The periodic table of being senior</Heading>
          <button type="button" className={styles.surprise} onClick={surprise}>
            Pick one for me
          </button>
        </div>

        <div className={styles.filters}>
          <form
            role="search"
            className={styles.search}
            onSubmit={(event) => {
              event.preventDefault();
              if (term && matching.length) history.push(matching[0].path);
            }}
          >
            <input
              ref={search}
              type="search"
              value={query}
              placeholder="Search topics"
              aria-label="Search topics"
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd aria-hidden="true">/</kbd>
          </form>
          <div className={styles.legends}>
            {LEGENDS.map(({ title, senior }) => (
              <div key={title} className={styles.legend} role="group" aria-label={`Filter by group: ${title}`}>
                <span className={styles.legendTitle} aria-hidden="true">{title}</span>
                {groups
                  .filter((g) => g.senior === senior && g.id !== 'senior')
                  .map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      data-group={id}
                      aria-pressed={group === id}
                      onClick={() => setGroup(group === id ? null : id)}
                    >
                      {label}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.frame}>
          <div
            ref={grid}
            className={clsx(styles.grid, filtering && styles.filtering, expanded && styles.expanded)}
            onPointerMove={(e) => e.pointerType === 'mouse' && conduct(e.clientX, e.clientY)}
            onPointerLeave={() => {
              conduct(null);
              setActive(null);
            }}
            onKeyDown={onArrow}
          >
            <div className={styles.panel} aria-live={term ? 'polite' : 'off'}>
              {shown ? (
                <>
                  <p className={styles.panelSymbol} data-group={shown.group}>{shown.symbol}</p>
                  <div>
                    <p className={styles.panelName}>{shown.name}</p>
                    <p>{describe(shown, groups, found.has(shown.path))}</p>
                  </div>
                </>
              ) : term ? (
                <p>Nothing matches “{query.trim()}”. Maybe it’s yet to be synthesised.</p>
              ) : (
                <div>
                  <p className={styles.count}>
                    {discoveredCount}<span> / {elements.length} discovered</span>
                  </p>
                  <p>
                    Each element is a page. Read one and it stays hot.
                    {discoveredCount > 0 && (
                      <button type="button" className={styles.reset} onClick={forgetAll}>
                        Cool everything down
                      </button>
                    )}
                  </p>
                </div>
              )}
            </div>

            {tiles.map(({ element, at }) => (
              <Link
                key={element.number}
                to={element.path}
                data-tile={element.number}
                data-group={element.group}
                className={clsx(
                  styles.tile,
                  element.stub && styles.stub,
                  found.has(element.path) && element !== TUNGSTEN && styles.hot,
                  filtering && !matches(element) && styles.dimmed,
                )}
                style={{ '--row': at[0], '--column': at[1] }}
                aria-label={`${element.name}. ${describe(element, groups, found.has(element.path))}`}
                onPointerEnter={() => setActive(element)}
                onFocus={() => setActive(element)}
                onBlur={() => setActive(null)}
              >
                <span className={styles.number}>{element.number}</span>
                <span className={styles.symbol}>{element.symbol}</span>
                <span className={styles.name}>{element.name}</span>
              </Link>
            ))}
          </div>
          {!filtering && !expanded && (
            <button type="button" className={styles.more} onClick={() => setExpanded(true)}>
              Show all {elements.length} elements
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
