const JOBS = [
  { name: 'fix a typo', priority: 3 },
  { name: 'reply to Ada', priority: 2 },
  { name: 'put out the fire', priority: 1 },
  { name: 'water the plant', priority: 4 },
];

/** Which job each structure hands you next, as an index into the waiting jobs. */
const NEXT = {
  stack: (jobs) => jobs.length - 1,
  queue: () => 0,
  priority: (jobs) =>
    jobs.reduce((best, job, i) => (job.priority < jobs[best].priority ? i : best), 0),
};

const TAKEN = {
  stack: 'Last in, first out. The newest job wins, and the oldest one may wait forever. Perfect for undo, terrible for a post office.',
  queue: 'First in, first out. It’s perfectly fair, even while something is on fire.',
  priority: 'The most urgent job comes out, whenever it went in. A heap does this without sorting the whole list.',
};

export const takeOut = {
  heading: 'Put some jobs in, then take them out',
  start: { kind: 'stack', jobs: JOBS.slice(0, 3), taken: null, added: 3 },
  controls: [
    { label: 'Keep them in', key: 'kind', options: [['stack', 'A stack'], ['queue', 'A queue'], ['priority', 'A priority queue']] },
    {
      actions: [
        ['Take one out', ({ kind, jobs }) => {
          if (!jobs.length) return { taken: null };
          const next = NEXT[kind](jobs);
          return { taken: jobs[next].name, jobs: jobs.filter((_, i) => i !== next) };
        }],
        ['Add a job', ({ jobs, added }) =>
          jobs.length < 6
            ? { jobs: [...jobs, JOBS[added % JOBS.length]], added: added + 1, taken: null }
            : {}],
      ],
    },
  ],
  show: ({ kind, jobs, taken }) => ({
    code: [
      ...(jobs.length
        ? jobs.map(({ name, priority }) => `${name}${kind === 'priority' ? `  (priority ${priority})` : ''}`)
        : ['(empty)']),
      taken ? `You got: ${taken}` : 'You got: nothing yet',
    ],
    note: taken
      ? TAKEN[kind]
      : jobs.length
        ? 'The jobs are listed in the order they went in. Which one do you expect to get?'
        : 'Nothing left to do. Enjoy it, somebody is typing.',
  }),
};

const NEEDS = {
  position: ['Array', 'O(1)', 'Everything sits in a row, so item 4,000 is as close as item 4. It’s also the default. Start here and leave when you have a reason.'],
  key: ['Hash map', 'O(1) on average', 'Give it a key and it goes almost straight to the value. After the array, it’s the one you’ll use most.'],
  seen: ['Set', 'O(1) on average', 'A hash map that only remembers keys. It turns a slow "is it already in the list?" into a quick question.'],
  range: ['Sorted tree', 'O(log n)', 'It stays in order while things come and go, so "everything from March" is one short walk. A database index works this way.'],
  urgent: ['Heap', 'O(log n) to take one out', 'It always knows the smallest or largest, and it doesn’t waste time sorting the rest.'],
  links: ['Graph', 'It depends on the question', 'Things, and the connections between them. A map from each thing to its neighbours is usually all the code you need.'],
  prefix: ['Trie', 'O(length of the word)', 'A tree of letters. Walk down "t", "u", "n" and everything below you starts with "tun".'],
};

export const chooser = {
  heading: 'What will you ask it most often?',
  start: { need: 'position' },
  controls: [
    {
      label: 'The question',
      key: 'need',
      options: [
        ['position', 'What’s at number 12?'],
        ['key', 'What belongs to this customer?'],
        ['seen', 'Have I seen this before?'],
        ['range', 'What’s between March and May?'],
        ['urgent', 'What’s most urgent?'],
        ['links', 'How are these connected?'],
        ['prefix', 'What starts with "tun"?'],
      ],
    },
  ],
  show: ({ need }) => {
    const [name, cost, note] = NEEDS[need];
    return { code: [`cost: ${cost}`, `try:  ${name}`], note };
  },
};
