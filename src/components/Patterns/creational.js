const FAMILIES = { local: ['FolderStorage', 'ArrayQueue'], aws: ['S3Storage', 'SqsQueue'] };

export const abstractFactory = {
  heading: 'Pick a family',
  start: { family: 'local', shortcut: false },
  controls: [
    { label: 'Where does it run?', key: 'family', options: [['local', 'My laptop'], ['aws', 'AWS']] },
    { label: 'Shortcuts', toggles: [['shortcut', 'Somebody writes new SqsQueue() directly']] },
  ],
  show: ({ family, shortcut }) => {
    const [storage, queue] = FAMILIES[family];
    const actual = shortcut ? 'SqsQueue' : queue;
    return {
      code: [`> createApp(${family})`, `storage: ${storage}`, `queue:   ${actual}`],
      note:
        actual !== queue
          ? 'Your laptop is now putting messages on a real queue in the cloud. A matching set only works if nobody shops elsewhere.'
          : shortcut
            ? 'It works here, by luck. Now switch to your laptop.'
            : 'One choice, and every part matches. createApp() doesn’t know which family it got.',
    };
  },
};

export const builder = {
  heading: 'Build a sandwich',
  start: { bread: false, fillings: [], built: false },
  controls: [
    {
      actions: [
        ['.bread(\'rye\')', () => ({ bread: true, built: false })],
        ['.add(\'cheese\')', ({ fillings }) => ({ fillings: [...fillings, 'cheese'].slice(0, 6), built: false })],
        ['.add(\'tomato\')', ({ fillings }) => ({ fillings: [...fillings, 'tomato'].slice(0, 6), built: false })],
        ['.build()', () => ({ built: true })],
      ],
    },
  ],
  show: ({ bread, fillings, built }) => {
    const chain = [
      '> new SandwichBuilder()',
      ...(bread ? ['    .bread(\'rye\')'] : []),
      ...fillings.map((filling) => `    .add('${filling}')`),
    ];
    if (!built) {
      return {
        code: chain,
        note: fillings.length === 6
          ? 'That’s as tall as we’re allowed to go. Something about the ceiling.'
          : 'Nothing exists yet. The builder is only taking notes until you call build().',
      };
    }
    if (!bread) {
      return {
        code: [...chain, '    .build()', 'Error: A sandwich needs bread'],
        note: 'The check happens once, at the end, so nobody can ever be handed half a sandwich.',
      };
    }
    return {
      code: [...chain, '    .build()', `{ bread: 'rye', fillings: [${fillings.map((f) => `'${f}'`).join(', ')}] }`],
      note: fillings.length ? 'Finished and valid. It reads like the order you’d give at the counter.' : 'Technically valid. Technically.',
    };
  },
};

const PIZZERIAS = {
  NaplesPizzeria: ['a thin one, with basil', 'Same oven, same slicing. Only makePizza() is different.'],
  ChicagoPizzeria: ['a deep one, with a fork', 'order() has no idea that this is a different pizza. Naples has strong feelings about it.'],
};

export const factoryMethod = {
  heading: 'Order from somewhere',
  start: { place: 'NaplesPizzeria' },
  controls: [
    { label: 'Which pizzeria?', key: 'place', options: [['NaplesPizzeria', 'Naples'], ['ChicagoPizzeria', 'Chicago']] },
  ],
  show: ({ place }) => ({
    code: [`> new ${place}().order()`, `makePizza()  → ${PIZZERIAS[place][0]}`, 'bake it      → same for everyone', 'slice it     → same for everyone'],
    note: PIZZERIAS[place][1],
  }),
};

export const prototype = {
  heading: 'Copy it, then change the copy',
  start: { how: 'spread', changed: false },
  controls: [
    {
      label: 'How do you copy?',
      key: 'how',
      options: [['spread', '{ ...invoice }'], ['clone', 'structuredClone(invoice)']],
    },
    { actions: [['Change the city on the copy', () => ({ changed: true })]] },
  ],
  show: ({ how, changed }) => {
    const leaked = changed && how === 'spread';
    return {
      code: [
        `copy.address.city     → '${changed ? 'Rome' : 'Oslo'}'`,
        `invoice.address.city  → '${leaked ? 'Rome' : 'Oslo'}'`,
      ],
      note: leaked
        ? 'You moved the original to Rome too. Spreading copies the outside, and both invoices still share one address.'
        : changed
          ? 'The original stayed in Oslo. A deep copy brings its own address along.'
          : 'Two invoices, same city. Now change the copy and keep an eye on the original.',
    };
  },
};

export const singleton = {
  heading: 'Run two tests',
  start: { shared: true, ran: [] },
  controls: [
    { label: 'How do the tests get their settings?', key: 'shared', options: [[true, 'From a singleton'], [false, 'Each gets its own']] },
    {
      actions: [
        ['Run test A', ({ ran }) => ({ ran: [...ran.filter((t) => t !== 'A'), 'A'] })],
        ['Run test B', ({ ran }) => ({ ran: [...ran.filter((t) => t !== 'B'), 'B'] })],
      ],
    },
  ],
  show: ({ shared, ran }) => {
    if (!ran.length) return { code: [], note: 'Test A switches the currency to yen. Test B expects euros. Run them in either order.' };
    const lines = ran.map((test, i) => {
      if (test === 'A') return 'Test A: passed (currency is now JPY)';
      return shared && ran.slice(0, i).includes('A') ? 'Test B: FAILED, expected EUR but got JPY' : 'Test B: passed';
    });
    const failed = lines.some((line) => line.includes('FAILED'));
    return {
      code: lines,
      note: failed
        ? 'Nothing is wrong with B. A left the lights on, and there’s only one house. Start again and run B first.'
        : !shared
          ? 'Any order, any number of times. Nobody can see anybody else’s settings.'
          : ran.length === 2
            ? 'Both pass, because B went first. A test suite that depends on running order is a very patient trap.'
            : 'Fine so far. Now run the other one.',
    };
  },
};
