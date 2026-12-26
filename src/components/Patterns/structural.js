const PROVIDERS = {
  old: ['checkout(oldBank)', 'paid €49.50', 'This is how it’s always worked. Then somebody found a cheaper provider.'],
  raw: ['checkout(newBank)', 'Error: provider.pay is not a function', 'It does the same job, with a different plug. You could rewrite the checkout, or pack an adapter.'],
  adapted: ['checkout(new NewBankAdapter(newBank))', 'paid €49.50', 'The adapter turned euros into cents on the way through. The checkout didn’t notice.'],
};

export const adapter = {
  heading: 'Plug in a payment provider',
  start: { provider: 'old' },
  controls: [
    {
      label: 'What do you pass to the checkout?',
      key: 'provider',
      options: [['old', 'The old bank'], ['raw', 'The new bank'], ['adapted', 'The new bank, in an adapter']],
    },
  ],
  show: ({ provider }) => {
    const [call, reply, note] = PROVIDERS[provider];
    return { code: [`> ${call}`, reply], note };
  },
};

export const bridge = {
  heading: 'Count the classes',
  start: { kinds: 2, channels: 3 },
  controls: [
    { label: 'Kinds of message (reminder, alarm…)', key: 'kinds', options: [[1, '1'], [2, '2'], [4, '4'], [8, '8']] },
    { label: 'Ways to send one (email, text…)', key: 'channels', options: [[1, '1'], [3, '3'], [6, '6']] },
  ],
  show: ({ kinds, channels }) => ({
    code: [
      `A class for each combination: ${kinds} × ${channels} = ${kinds * channels}`,
      `With a bridge:                ${kinds} + ${channels} = ${kinds + channels}`,
    ],
    note:
      kinds * channels <= kinds + channels
        ? 'No bridge needed. You’d be building one across a puddle.'
        : kinds * channels > 20
          ? 'Somebody has to name all of those. UrgentCarrierPigeonReminder, anyone?'
          : 'Multiplying loses to adding, and the gap grows every time one of the lists does.',
  }),
};

const SIZES = {
  file: ['photo.jpg', '3', 'A file knows its own size. Done.'],
  folder: ['holiday', '8', 'The folder asked what’s inside it, 3 and 5, and added them up.'],
  disk: ['disk', '20', 'The disk asked the folder, and the folder asked its files. You asked once.'],
};

export const composite = {
  heading: 'How big is it?',
  start: { what: 'file' },
  controls: [
    { label: 'Ask one of them', key: 'what', options: [['file', 'A file'], ['folder', 'A folder'], ['disk', 'The whole disk']] },
  ],
  show: ({ what }) => {
    const [name, size, note] = SIZES[what];
    return {
      code: ['disk', '├─ holiday', '│  ├─ photo.jpg  3', '│  └─ video.mp4  5', '└─ backup.zip   12', `> ${name}.size()`, size],
      note,
    };
  },
};

const LAYERS = {
  none: ['fetchUser', ['Error: timed out'], 'The first call always times out here, because that’s the sort of day it is.'],
  log: ['withLog(fetchUser)', ['log: calling', 'Error: timed out'], 'It still fails, but now there’s a record of it.'],
  retry: ['withRetry(fetchUser)', ['Ada'], 'It worked on the second go. Nobody will ever know there was a first.'],
  logRetry: ['withLog(withRetry(fetchUser))', ['log: calling', 'Ada'], 'The log is on the outside, so it sees one call. The retry underneath stays a secret.'],
  retryLog: ['withRetry(withLog(fetchUser))', ['log: calling', 'log: calling', 'Ada'], 'The log is on the inside, so it sees both tries. Same layers, different order, different result.'],
};

export const decorator = {
  heading: 'Dress up a function',
  start: { layers: 'none' },
  controls: [
    {
      label: 'What is it wearing?',
      key: 'layers',
      options: [
        ['none', 'Nothing'],
        ['log', 'A log'],
        ['retry', 'A retry'],
        ['logRetry', 'A log over a retry'],
        ['retryLog', 'A retry over a log'],
      ],
    },
  ],
  show: ({ layers }) => {
    const [call, output, note] = LAYERS[layers];
    return { code: [`> await ${call}('ada')`, ...output], note };
  },
};

const STEPS = [
  ['reserve', 'stock.reserve(order)', 'You sold a teapot you don’t have.'],
  ['charge', 'payments.charge(order)', 'You sent the teapot for free. Ada will recommend you to everyone.'],
  ['ship', 'shipping.book(order)', 'Ada has paid for a teapot that’s still on your shelf.'],
];

export const facade = {
  heading: 'Place an order by hand',
  start: { facade: false, reserve: true, charge: false, ship: true },
  controls: [
    { label: 'How do you order?', key: 'facade', options: [[false, 'Call each part myself'], [true, 'shop.placeOrder(order)']] },
    { label: 'Which steps did you remember?', toggles: [['reserve', 'Reserve stock'], ['charge', 'Take payment'], ['ship', 'Book delivery']] },
  ],
  show: (state) => {
    if (state.facade) {
      return {
        code: ['> shop.placeOrder(order)', ...STEPS.map(([, call]) => `  ${call}`), 'ordered'],
        note: 'Always all three, always in that order. What you ticked no longer matters, because it’s no longer your job.',
      };
    }
    const done = STEPS.filter(([id]) => state[id]);
    const missed = STEPS.find(([id]) => !state[id]);
    return {
      code: done.length ? done.map(([, call]) => `> ${call}`) : ['> // TODO'],
      note: !done.length
        ? 'You’ve done nothing, very reliably.'
        : missed
          ? missed[2]
          : 'All three. Now make sure that everyone who ever places an order in this codebase remembers them too.',
    };
  },
};

const size = (kb) =>
  kb >= 1e6 ? `${(kb / 1e6).toLocaleString('en-GB', { maximumFractionDigits: 1 })} GB`
    : `${(kb / 1e3).toLocaleString('en-GB', { maximumFractionDigits: 1 })} MB`;

export const flyweight = {
  heading: 'Plant a forest',
  start: { trees: 1000, shared: false },
  controls: [
    { label: 'How many trees?', key: 'trees', options: [[10, '10'], [1000, '1,000'], [1000000, '1,000,000']] },
    { label: 'Who has the picture?', key: 'shared', options: [[false, 'Every tree has its own'], [true, 'Trees of a kind share one']] },
  ],
  show: ({ trees, shared }) => {
    // 3 kinds of tree, 50 KB a picture, and 16 bytes for each tree's position.
    const kb = (trees * 16) / 1000 + (shared ? Math.min(3, trees) : trees) * 50;
    return {
      code: [
        `${trees.toLocaleString('en-GB')} positions, ${(shared ? 3 : trees).toLocaleString('en-GB')} pictures`,
        `Memory: ${size(kb)}`,
      ],
      note:
        trees === 10
          ? 'It’s ten trees. Whatever you do, nobody will notice. Go outside and look at a real one.'
          : shared
            ? 'Three pictures, however many trees. Only the position belongs to the tree.'
            : trees === 1000
              ? 'Not terrible. Now try a proper forest.'
              : 'A million copies of the same three pictures. That whirring sound is your laptop.',
    };
  },
};

export const proxy = {
  heading: 'Ask about the weather',
  start: { asked: [] },
  controls: [
    {
      actions: [
        ['Oslo?', ({ asked }) => ({ asked: [...asked, 'Oslo'].slice(-6) })],
        ['Rome?', ({ asked }) => ({ asked: [...asked, 'Rome'].slice(-6) })],
      ],
    },
  ],
  show: ({ asked }) => {
    if (!asked.length) return { code: [], note: 'The real weather service is slow, and it charges for each question. Ask it something.' };
    const seen = new Set();
    const lines = asked.map((city) => {
      const cached = seen.has(city);
      seen.add(city);
      return `${city}: ${city === 'Oslo' ? 'snow' : 'sun'}  ${cached ? '(remembered, 0 seconds)' : '(asked the service, 2 seconds)'}`;
    });
    return {
      code: lines,
      note: lines.at(-1).includes('remembered')
        ? 'You asked the same question the same way. The proxy answered, and the real service had a nap.'
        : 'The proxy hadn’t heard this one, so it went and asked. Ask again.',
    };
  },
};
