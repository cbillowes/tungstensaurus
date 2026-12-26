/* Models behind the demos on the practices pages. */

const servers = (count) => `${count} ${count === 1 ? 'server' : 'servers'}`;

/* Infrastructure as code: a file, what's really running, and the difference */

export const planAndApply = {
  heading: 'The file and the real world',
  start: { want: 2, encrypt: false, real: 2, encrypted: false, open: false, empty: false, last: 'start' },
  controls: [
    { label: 'The file asks for', key: 'want', options: [[2, '2 servers'], [3, '3 servers'], [5, '5 servers']] },
    { label: 'Also in the file', toggles: [['encrypt', 'Encrypt the database']] },
    {
      actions: [
        ['Let Dave “quickly fix something”', () => ({ open: true, last: 'dave' })],
        ['Lose a server', ({ real }) => ({ real: Math.max(0, real - 1), last: 'lost' })],
        ['Apply the file', ({ want, encrypt, encrypted, empty }) => ({
          real: want,
          open: false,
          encrypted: encrypt,
          empty: empty || encrypt !== encrypted,
          last: 'apply',
        })],
      ],
    },
  ],
  show: ({ want, encrypt, real, encrypted, open, empty, last }) => {
    const replace = encrypt !== encrypted;
    const plan = [
      real < want && `  + create ${servers(want - real)}`,
      real > want && `  - destroy ${servers(real - want)}`,
      open && '  ~ close port 22, which is open to the whole internet',
      replace && '  -/+ destroy the database, and create a new one',
    ].filter(Boolean);

    let note = 'The file and the real world agree. Apply it a hundred times, and nothing happens. Now change something.';
    if (replace) note = 'Read the line about the database again. This setting can’t be changed after it’s made, so the tool will make a new one. An empty one. This is why you read the plan.';
    else if (open) note = 'Dave needed to get in, and Dave forgot to close the door. Nobody would have noticed, but the plan did. This is called drift.';
    else if (real < want) note = 'You don’t say how to get there. The tool compares, and finds out what’s missing.';
    else if (real > want) note = 'Fewer servers in the file means that some have to go. It’s the same command, so look for the minus signs.';
    else if (empty) note = 'Everything matches the file. The database is exactly as you asked, and has nothing in it. I hope you had a backup.';
    else if (last === 'apply') note = 'Done, and it’ll look the same tomorrow. Whatever anyone did by hand is gone too.';

    return {
      code: [
        `running: ${servers(real)}, 1 database${empty ? ' (empty)' : ''}${open ? ', 1 open door' : ''}`,
        '',
        'plan:',
        ...plan,
        plan.length ? 'Apply these changes?' : 'No changes. Everything matches the file.',
      ],
      note,
    };
  },
};

/* Testing: break the code, and see which tests notice */

const SHIPPING = {
  none: { line: 'const shipping = (total) => (total >= 50 ? 0 : 5);', shipping: (total) => (total >= 50 ? 0 : 5) },
  edge: { line: 'const shipping = (total) => (total > 50 ? 0 : 5);', shipping: (total) => (total > 50 ? 0 : 5) },
  never: { line: 'const shipping = (total) => 5;', shipping: () => 5 },
  unplugged: { line: 'const shipping = (total) => (total >= 50 ? 0 : 5); // the page never calls it', shipping: (total) => (total >= 50 ? 0 : 5), unplugged: true },
};

const TESTS = [
  ['typical', '20 pays, 80 ships free', ({ shipping }) => shipping(20) === 5 && shipping(80) === 0],
  ['exact', 'exactly 50 ships free', ({ shipping }) => shipping(50) === 0],
  ['journey', 'buy something for 80 in a real browser', ({ shipping, unplugged }) => !unplugged && shipping(80) === 0],
  // Expects whatever the code does now, so it can't disagree with it.
  ['copied', 'does what the code does', () => true],
];

export const breakIt = {
  heading: 'Orders of 50 or more ship free. Break it.',
  start: { bug: 'none', typical: true, exact: false, journey: false, copied: false },
  controls: [
    {
      label: 'The bug',
      key: 'bug',
      options: [['none', 'No bug'], ['edge', '> instead of >='], ['never', 'Shipping is never free'], ['unplugged', 'The page doesn’t use it']],
    },
    {
      label: 'Your tests',
      toggles: [
        ['typical', 'Two typical orders'],
        ['exact', 'Exactly 50'],
        ['journey', 'The whole journey'],
        ['copied', 'One that AI wrote by reading the code'],
      ],
    },
  ],
  show: ({ bug, ...chosen }) => {
    const code = SHIPPING[bug];
    const results = TESTS.filter(([id]) => chosen[id]).map(([id, name, run]) => ({ id, name, passes: run(code) }));
    const caught = results.filter(({ passes }) => !passes);
    const onlyCopied = results.length === 1 && chosen.copied;

    let note = 'Green, and correct. Now pick a bug, and see whether they stay green.';
    if (!results.length) note = 'No tests, so no failures. It’s a popular strategy.';
    else if (bug !== 'none' && caught.length) note = 'Caught before a customer saw it. That’s the whole job of a test: to be red at the right moment.';
    else if (bug !== 'none' && onlyCopied) note = 'It read the code, saw what it does, and wrote down that this is what it should do. It will agree with any bug you like.';
    else if (bug === 'edge') note = 'Everything’s green, and somebody with a basket of exactly 50 is writing you an email. Bugs like to live on the edge.';
    else if (bug === 'never') note = 'Green, and nobody has ever had free shipping. Your tests don’t look at the one thing that matters.';
    else if (bug === 'unplugged') note = 'The function is perfect. Nobody calls it. Small tests can’t see this, so you need one or two that use the whole thing.';

    return {
      code: [
        code.line,
        ...results.map(({ name, passes }) => `${passes ? 'pass' : 'FAIL'}  ${name}`),
        caught.length ? `${caught.length} failed. Don’t ship it.` : `${results.length} passed. Ship it?`,
      ],
      note,
    };
  },
};

/* Code review: four comments you could leave on the same change */

const COMMENTS = {
  name: ['Can we call it “invoice” rather than “inv”?', 'Fair, and it’s the easiest thing to spot. That’s the problem: it feels like reviewing. Meanwhile, look at what disappeared.'],
  log: ['There’s a console.log left in.', 'Well spotted, and a linter could have told them. Save your eyes for what a tool can’t see.'],
  fine: ['Looks good to me!', 'The tests pass, because nobody had written one for this. It’s live by lunchtime, and by the evening somebody has found out that the numbers in the address go up by one.'],
  owner: ['The old line only found your own invoices. Can anyone open anyone’s now?', 'That’s the one. It’s in the line that was removed, so it’s easy to miss. The other two comments are fine as well, as long as this one comes first.'],
};

export const reviewIt = {
  heading: 'Tidy up invoices. All tests pass. OK to merge?',
  start: { comment: null },
  controls: [
    {
      label: 'You have time for one comment',
      key: 'comment',
      options: [['name', 'A name'], ['log', 'A leftover'], ['owner', 'Something missing'], ['fine', 'Looks good']],
    },
  ],
  show: ({ comment }) => ({
    code: [
      '  app.get("/invoices/:id", async (req, res) => {',
      '-   const invoice = await db.invoices.find({ id: req.params.id, userId: req.user.id });',
      '-   res.json(invoice);',
      '+   const inv = await findInvoice(req.params.id);',
      '+   console.log("got here");',
      '+   res.json(inv);',
      '  });',
      comment ? `You: ${COMMENTS[comment][0]}` : 'You: …',
    ],
    note: comment ? COMMENTS[comment][1] : 'Minus is what was there, and plus is what’s new. Read it before you choose.',
  }),
};

/* Continuous delivery: how many people meet the bug */

const CUSTOMERS_PER_HOUR = 6000;

export const releaseIt = {
  heading: 'You’re about to release a bug',
  start: { share: 100, notice: 60, undo: 30 },
  controls: [
    { label: 'Release it to', key: 'share', options: [[1, '1% first'], [10, '10% first'], [100, 'Everyone']] },
    { label: 'You find out', key: 'notice', options: [[5, 'From an alert, in 5 minutes'], [60, 'From a customer, in an hour']] },
    { label: 'You undo it with', key: 'undo', options: [[1, 'A switch, in 1 minute'], [30, 'Another release, in 30 minutes']] },
  ],
  show: ({ share, notice, undo }) => {
    const minutes = notice + undo;
    const people = Math.round((CUSTOMERS_PER_HOUR / 60) * (share / 100) * minutes);
    let note = 'Better. The bug is the same each time. All you changed is how many people get to meet it.';
    if (share === 100 && notice === 60 && undo === 30) note = 'You didn’t write a worse bug than anyone else. You only gave it a bigger audience, and more time.';
    else if (share === 1 && notice === 5 && undo === 1) note = 'You can write to each of them and say sorry. This is why some teams release twenty times a day without being nervous.';
    else if (share === 1) note = 'Few people, whatever else you do. But 1% is also quiet, so compare them with the other 99%, or nobody will notice that they’re unhappy.';
    else if (share === 100) note = 'Being quick helps. Letting fewer people in at first helps more.';
    return {
      code: [
        `${CUSTOMERS_PER_HOUR.toLocaleString('en-GB')} customers an hour, and the bug is live for ${minutes} minutes`,
        `People who couldn’t pay: ${people.toLocaleString('en-GB')}`,
      ],
      note,
    };
  },
};

/* Observability: one slow checkout, and three places to look */

const SIGNALS = {
  metrics: {
    lines: [
      'checkout, last hour',
      '  requests   12,400',
      '  errors       0.1%',
      '  average    580 ms',
      '  median     210 ms',
      '  95th      4,810 ms',
    ],
    found: 'Found: it’s slow for some people, and fine for most.',
    note: 'Metrics tell you that something’s wrong, and how badly. The average looks almost healthy, which is what averages are for. Now, where does the time go?',
  },
  traces: {
    lines: [
      'POST /checkout              4,810 ms',
      '  check the basket             40 ms',
      '  work out the shipping        60 ms',
      '  charge the card           4,650 ms',
      '    try 1                   2,000 ms  timeout',
      '    try 2                   2,000 ms  timeout',
      '    try 3                     650 ms  ok',
      '  save the order               60 ms',
    ],
    found: 'Found: we wait for the payment service, twice, for nothing.',
    note: 'A trace follows one request through every step, so it tells you where. It worked in the end, so there’s no error to see either. But why do the first two fail?',
  },
};

const LOGS = [
  ['a41', 'charge try=1 host=pay-old timeout'],
  ['c07', 'charge try=1 host=pay-new ok'],
  ['a41', 'charge try=2 host=pay-old timeout'],
  ['b93', 'charge try=1 host=pay-old timeout'],
  ['a41', 'charge try=3 host=pay-new ok'],
  ['b93', 'charge try=2 host=pay-new ok'],
];

export const slowCheckout = {
  heading: '“Checkout is slow.” Why?',
  start: { look: 'metrics', ids: false },
  controls: [
    { label: 'Look at', key: 'look', options: [['metrics', 'Metrics'], ['traces', 'A trace'], ['logs', 'Logs']] },
    { label: 'Your logs', toggles: [['ids', 'Give every request an ID']] },
  ],
  show: ({ look, ids }) => {
    if (look !== 'logs') {
      const { lines, found, note } = SIGNALS[look];
      return { code: [...lines, found], note };
    }
    if (!ids) {
      return {
        code: [...LOGS.map(([, text]) => text), 'Found: some timeouts. Whose? Good question.'],
        note: 'Three customers are talking at the same time, and you can’t tell who said what. Give every request an ID.',
      };
    }
    return {
      code: [
        ...LOGS.filter(([id]) => id === 'a41').map(([id, text]) => `request=${id} ${text}`),
        'Found: pay-old. We switched it off last week, and it’s still on the list.',
      ],
      note: 'Logs have the details, so they tell you why. Metrics said that it’s slow, the trace said where, and the log said why. Try starting with the logs next time, and count how long it takes.',
    };
  },
};
