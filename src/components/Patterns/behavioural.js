const CHECKS = [
  ['login', '401 Who are you?'],
  ['limit', '429 Slow down, please'],
  ['valid', '400 That’s not an order'],
];

export const chain = {
  heading: 'Send a request down the line',
  start: { login: true, limit: true, valid: false },
  controls: [
    { label: 'About this request', toggles: [['login', 'Logged in'], ['limit', 'Under the rate limit'], ['valid', 'Valid order']] },
  ],
  show: (state) => {
    const stop = CHECKS.findIndex(([id]) => !state[id]);
    const names = ['checkLogin', 'checkLimit', 'checkOrder', 'placeOrder'];
    const reached = stop < 0 ? names : names.slice(0, stop + 1);
    return {
      code: [
        ...reached.map((name, i) => `${name}: ${i === stop ? 'stop' : i === 3 ? 'done' : 'next()'}`),
        stop < 0 ? '201 Ordered' : CHECKS[stop][1],
      ],
      note:
        stop < 0
          ? 'It made it all the way. placeOrder() can trust that everything before it has been checked.'
          : stop === 0
            ? 'Stopped at the door. Nothing further down did any work, which is why the cheap check goes first.'
            : 'Each one handles it or passes it on. None of them knows who’s next.',
    };
  },
};

export const command = {
  heading: 'Fill a basket, then change your mind',
  start: { history: [], undone: false },
  controls: [
    {
      actions: [
        ['Add a teapot', ({ history }) => ({ history: [...history, 'teapot'].slice(0, 6), undone: false })],
        ['Add a cup', ({ history }) => ({ history: [...history, 'cup'].slice(0, 6), undone: false })],
        ['Undo', ({ history }) => ({ history: history.slice(0, -1), undone: true })],
      ],
    },
  ],
  show: ({ history, undone }) => ({
    code: [
      ...history.map((item, i) => `${i + 1}. add ${item}`),
      `basket: [${history.join(', ')}]`,
    ],
    note: !history.length
      ? undone ? 'Nothing left to undo. If only everything worked like this.' : 'Each click becomes an object that knows how to do something and how to undo it.'
      : undone
        ? 'The last command was asked to undo itself. The button doesn’t know what that meant.'
        : 'The list above is the history. It’s also a log, and a queue, and something you could replay.',
  }),
};

const RULES = {
  and: ['and(over(100), member)', (o) => o.total > 100 && o.member],
  or: ['or(over(100), member)', (o) => o.total > 100 || o.member],
  not: ['and(over(100), not(member))', (o) => o.total > 100 && !o.member],
};

export const interpreter = {
  heading: 'Who gets free delivery?',
  start: { rule: 'and', total: 120, member: false },
  controls: [
    { label: 'The rule', key: 'rule', options: [['and', 'Over €100 and a member'], ['or', 'Over €100 or a member'], ['not', 'Over €100 and not a member']] },
    { label: 'The order', key: 'total', options: [[80, '€80'], [120, '€120']] },
    { label: 'The customer', toggles: [['member', 'Is a member']] },
  ],
  show: ({ rule, total, member }) => {
    const [text, run] = RULES[rule];
    const answer = run({ total, member });
    return {
      code: [
        `rule = ${text}`,
        `over(100) → ${total > 100}`,
        `member    → ${member}`,
        `rule(order) → ${answer}`,
      ],
      note:
        rule === 'not' && answer
          ? 'Free delivery for everyone except your loyal members. The interpreter did what it was told. Marketing has questions.'
          : 'Each small piece works out its own part, and the bigger piece combines them. New rules need no new code.',
    };
  },
};

const PAGES = [['Ada', 'Ben'], ['Cleo', 'Dev'], ['Eve']];

export const iterator = {
  heading: 'Keep asking for the next one',
  start: { asked: 0 },
  controls: [{ actions: [['next()', ({ asked }) => ({ asked: Math.min(asked + 1, 6) })]] }],
  show: ({ asked }) => {
    if (!asked) return { code: [], note: 'There are five customers, on three pages. Nothing has been fetched yet.' };
    const all = PAGES.flat();
    const lines = [];
    let seen = 0;
    PAGES.forEach((page, p) => {
      if (seen < asked) lines.push(`(fetched page ${p + 1})`);
      page.forEach((name) => {
        seen += 1;
        if (seen <= asked) lines.push(`{ value: '${name}', done: false }`);
      });
    });
    if (asked > all.length) lines.push('{ value: undefined, done: true }');
    return {
      code: lines,
      note:
        asked > all.length
          ? 'That’s everyone. A for…of loop does all of this for you and stops here.'
          : asked === 1
            ? 'You asked for one customer, and it fetched one page. The other two haven’t been touched.'
            : asked % 2
              ? 'It needed a new page, so it fetched one. You didn’t have to know that pages exist.'
              : 'This one was already on the page, so nothing was fetched.',
    };
  },
};

const plane = (name) => ({ queue, runway }) =>
  runway === name || queue.includes(name) ? {} : runway ? { queue: [...queue, name] } : { runway: name };

export const mediator = {
  heading: 'You’re the control tower',
  start: { runway: null, queue: [] },
  controls: [
    {
      actions: [
        ['Red asks to land', plane('Red')],
        ['Blue asks to land', plane('Blue')],
        ['Green asks to land', plane('Green')],
        ['Runway is clear', ({ queue }) => ({ runway: queue[0] ?? null, queue: queue.slice(1) })],
      ],
    },
  ],
  show: ({ runway, queue }) => ({
    code: [`runway:  ${runway ?? 'empty'}`, `waiting: ${queue.join(', ') || 'nobody'}`],
    note: !runway
      ? 'The runway is empty. Let’s have two planes ask at once.'
      : queue.length
        ? 'None of the planes know about each other. They only ever talk to the tower, which is how everyone prefers it.'
        : 'Go ahead, there’s nobody else. Now have another one ask before the runway is clear.',
  }),
};

const WORDS = ['Dear', 'boss,', 'I', 'quit', 'coffee.'];

export const memento = {
  heading: 'Save before you regret it',
  start: { words: 0, saved: null, restored: false },
  controls: [
    {
      actions: [
        ['Type a word', ({ words }) => ({ words: Math.min(words + 1, WORDS.length), restored: false })],
        ['Save', ({ words }) => ({ saved: words, restored: false })],
        ['Restore', ({ words, saved }) => ({ words: saved ?? words, restored: saved !== null })],
      ],
    },
  ],
  show: ({ words, saved, restored }) => ({
    code: [
      `saved:  ${saved === null ? 'nothing' : `"${WORDS.slice(0, saved).join(' ')}"`}`,
      `editor: "${WORDS.slice(0, words).join(' ')}"`,
    ],
    note: restored
      ? 'Back to how it was. Whoever kept the snapshot never looked inside it.'
      : words === 4
        ? 'A good moment to stop typing. Or to keep going.'
        : saved === null
          ? 'Nothing saved yet. You like to live dangerously.'
          : 'There’s a snapshot. Type some more, then restore it.',
  }),
};

export const observer = {
  heading: 'Open the chat, close it, open it again',
  start: { tidy: false, open: false, listeners: 0, heard: null },
  controls: [
    { label: 'When the chat closes, does it unsubscribe?', key: 'tidy', options: [[false, 'No, we forgot'], [true, 'Yes']] },
    {
      actions: [
        ['Open or close the chat', ({ open, listeners, tidy }) =>
          open
            ? { open: false, listeners: tidy ? listeners - 1 : listeners, heard: null }
            : { open: true, listeners: listeners + 1, heard: null }],
        ['A message arrives', ({ listeners }) => ({ heard: listeners })],
      ],
    },
  ],
  show: ({ open, listeners, heard }) => ({
    code: [
      `chat: ${open ? 'open' : 'closed'}`,
      `subscribers: ${listeners}`,
      ...(heard === null ? [] : [heard ? 'ping! '.repeat(Math.min(heard, 8)).trim() : '(silence)']),
    ],
    note:
      listeners > (open ? 1 : 0)
        ? heard
          ? 'More pings than open chats. The closed ones are still listening, and still in memory. This is a real bug you will meet.'
          : 'The chat you closed is still subscribed. Have a message arrive.'
        : heard
          ? 'One open chat, one ping. The sender didn’t need to know who was listening.'
          : open
            ? 'Subscribed. Have a message arrive, then close and open the chat a few times.'
            : 'Nobody is listening. Open the chat.',
  }),
};

const MOVES = {
  draft: { pay: 'paid', cancel: 'cancelled' },
  paid: { ship: 'shipped', cancel: 'cancelled' },
  shipped: {},
  cancelled: {},
};
const REFUSALS = {
  'draft ship': 'Nice try. Pay first.',
  'paid pay': 'You’ve already paid. We’re honest like that.',
  'shipped pay': 'Paid, packed and on a van.',
  'shipped ship': 'It can’t leave twice.',
  'shipped cancel': 'Too late, it’s on a van. You’ll want a return, and that’s a new state for someone to add.',
};

const move = (action) => ({ now }) =>
  MOVES[now][action]
    ? { now: MOVES[now][action], said: `now ${MOVES[now][action]}` }
    : { said: `Error: ${REFUSALS[`${now} ${action}`] ?? 'This order is over. Let it go.'}` };

export const state = {
  heading: 'Same buttons, different answers',
  start: { now: 'draft', said: null },
  controls: [{ actions: [['pay()', move('pay')], ['ship()', move('ship')], ['cancel()', move('cancel')]] }],
  show: ({ now, said }) => ({
    code: [`state: ${now}`, ...(said ? [said] : [])],
    note: said?.startsWith('Error')
      ? 'The current state answered. There’s no pile of ifs checking what’s allowed.'
      : said
        ? 'The order swapped its state for another one, and the same buttons now do something else.'
        : 'It’s a draft. Try shipping it.',
  }),
};

const ROUTES = {
  cheapest: ['€3, five days', 'By bicycle, we think.'],
  fastest: ['€19, tomorrow', 'Same order, same checkout, one word different.'],
  greenest: ['€6, three days, by train', 'Adding this one took a new function. Nothing else changed.'],
};

export const strategy = {
  heading: 'Choose how to choose',
  start: { pick: 'cheapest' },
  controls: [
    { label: 'What matters most?', key: 'pick', options: [['cheapest', 'Price'], ['fastest', 'Speed'], ['greenest', 'The planet']] },
  ],
  show: ({ pick }) => ({ code: [`> deliver(order, ${pick})`, ROUTES[pick][0]], note: ROUTES[pick][1] }),
};

export const templateMethod = {
  heading: 'Same recipe, one different step',
  start: { type: 'CsvImport', hook: false },
  controls: [
    { label: 'What are you importing?', key: 'type', options: [['CsvImport', 'A CSV file'], ['JsonImport', 'A JSON file']] },
    { label: 'Optional step', toggles: [['hook', 'Also override done()']] },
  ],
  show: ({ type, hook }) => ({
    code: [
      `> new ${type}().run(file)`,
      'read()   the same for everyone',
      type === 'CsvImport' ? 'parse()  split on commas, hope for the best' : 'parse()  JSON.parse',
      'save()   the same for everyone',
      hook ? 'done()   send a message to the team' : 'done()   does nothing, unless you want it to',
    ],
    note: hook
      ? 'done() is a hook: an optional gap in the recipe. You may fill it, and nothing breaks if you don’t.'
      : 'The parent decides the order. The child only fills in parse(), and can’t forget to save.',
  }),
};

const VISITS = {
  words: ['countWords', '[1, 3, 3]', 'One visitor, one job, for every kind of node.'],
  html: ['toHtml', '["<h1>Teapots</h1>", "<p>They pour. Usually.</p>", "<img …>"]', 'A completely different job, and the document’s classes didn’t change.'],
};

export const visitor = {
  heading: 'Send somebody through the document',
  start: { job: 'words', video: false },
  controls: [
    { label: 'Who’s visiting?', key: 'job', options: [['words', 'A word counter'], ['html', 'An HTML writer']] },
    { label: 'The document', toggles: [['video', 'Somebody adds a new kind of node: Video']] },
  ],
  show: ({ job, video }) => {
    const [name, result, note] = VISITS[job];
    return video
      ? {
          code: [`> visit(page, ${name})`, `Error: ${name}.video is not a function`],
          note: 'New jobs are easy, but a new kind of node means updating every visitor you have. That’s the trade.',
        }
      : { code: [`> visit(page, ${name})`, result], note };
  },
};
