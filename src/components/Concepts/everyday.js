/* Models behind the demos on the key concepts, web, security and odd-one-out pages. */

/* Data modelling */

const OLD_HOME = '4 Elm Road';
const NEW_HOME = '9 Oak Lane';

const MODELS = {
  copied: {
    open: OLD_HOME,
    invoice: OLD_HOME,
    note: 'The invoice is right, but her new shoes are on their way to a stranger. Somebody has to remember to update every copy, and one day somebody won’t.',
  },
  linked: {
    open: NEW_HOME,
    invoice: NEW_HOME,
    note: 'The shoes arrive. But last year’s invoice now claims you delivered to a house she hadn’t bought yet, and the accountant has questions.',
  },
  both: {
    open: NEW_HOME,
    invoice: OLD_HOME,
    note: 'Both are right. “Where she lives” and “where we sent it” sounded like the same fact, but they’re two. Finding that out is what data modelling is for.',
  },
};

export const movingHouse = {
  heading: 'Ana moves house',
  start: { model: 'copied' },
  controls: [
    {
      label: 'Where do you keep her address?',
      key: 'model',
      options: [
        ['copied', 'In every order'],
        ['linked', 'Only with the customer'],
        ['both', 'With the customer, and copied to an order when it ships'],
      ],
    },
  ],
  show: ({ model }) => {
    const { open, invoice, note } = MODELS[model];
    return {
      code: [
        `Ana lives at:             ${NEW_HOME}`,
        `last year’s invoice says: ${invoice}`,
        `today’s order goes to:    ${open}`,
      ],
      note,
    };
  },
};

/* Caching */

const LIFETIME = 5;

export const shelf = {
  heading: 'What does a coffee cost?',
  start: { price: 3, copy: null, age: 0, clears: false, last: null },
  controls: [
    { label: 'Cache settings', toggles: [['clears', 'Clear the copy when the price changes']] },
    {
      actions: [
        ['Ask for the price', ({ price, copy, age }) => (copy === null
          ? { copy: price, age: 0, last: { from: 'the database', ms: 50, said: price } }
          : { last: { from: `the cache (${age} min old)`, ms: 1, said: copy } })],
        ['Raise the price', ({ price, copy, clears }) => ({ price: price + 1, copy: clears ? null : copy, last: null })],
        ['Wait a minute', ({ copy, age }) => (copy !== null && age + 1 >= LIFETIME
          ? { copy: null, age: 0, last: null }
          : { age: copy === null ? 0 : age + 1, last: null })],
      ],
    },
  ],
  show: ({ price, copy, age, last }) => {
    const stale = last && last.said !== price;
    let note = `Copies are kept for ${LIFETIME} minutes. Ask twice, raise the price, then ask again.`;
    if (stale) note = 'Quick, confident and wrong. The cache doesn’t know that the price changed, because nobody told it.';
    else if (last?.ms === 50) note = 'The cache was empty, so that took the long way round. It kept a copy for next time.';
    else if (last) note = 'Fifty times faster, and the database didn’t even wake up.';
    else if (copy !== null && copy !== price) note = 'The real price has changed and the copy hasn’t. Until it expires, everyone gets the old one.';
    else if (copy === null && price > 3) note = 'There’s no copy now, so the next person waits a little longer and gets the right price.';
    return {
      code: [
        `database: ${price}`,
        `cache:    ${copy === null ? 'empty' : `${copy}, ${age} min old`}`,
        last ? `You got ${last.said} from ${last.from}, in ${last.ms} ms` : 'Nobody has asked yet',
      ],
      note,
    };
  },
};

/* Concurrency: a deadlock over a pot and its lid */

const TOOLS = { near: { Ana: ['pot', 'lid'], Ben: ['lid', 'pot'] }, same: { Ana: ['pot', 'lid'], Ben: ['pot', 'lid'] } };
const other = (cook) => (cook === 'Ana' ? 'Ben' : 'Ana');
/** What a cook is holding: one thing after their first turn, both after the second, nothing when finished. */
const holding = ({ rule, ...turns }, cook) => (turns[cook] > 2 ? [] : TOOLS[rule][cook].slice(0, turns[cook]));
const wants = (state, cook) => (state[cook] < 2 ? TOOLS[state.rule][cook][state[cook]] : null);
const blocked = (state, cook) => {
  const next = wants(state, cook);
  return next !== null && holding(state, other(cook)).includes(next);
};
const turn = (cook) => (state) => (state[cook] > 2 || blocked(state, cook) ? {} : { [cook]: state[cook] + 1 });

const cookLine = (state, cook) => {
  if (state[cook] > 2) return `${cook}: finished, and put everything back`;
  const held = holding(state, cook).join(' and ') || 'nothing';
  if (blocked(state, cook)) return `${cook}: has ${held}, waiting for the ${wants(state, cook)}`;
  return `${cook}: has ${held}${state[cook] === 2 ? ', cooking' : ''}`;
};

export const kitchen = {
  heading: 'Two cooks, one pot, one lid',
  start: { rule: 'near', Ana: 0, Ben: 0 },
  controls: [
    {
      label: 'What do they pick up first?',
      key: 'rule',
      options: [['near', 'Whatever’s nearest'], ['same', 'Always the pot']],
    },
    { actions: [['Ana’s turn', turn('Ana')], ['Ben’s turn', turn('Ben')]] },
  ],
  show: (state) => {
    const stuck = blocked(state, 'Ana') && blocked(state, 'Ben');
    const done = state.Ana > 2 && state.Ben > 2;
    let note = 'Each of them needs both things. Give Ana a turn, then Ben, and see how dinner’s going.';
    if (stuck) note = 'Deadlock. Each is waiting for what the other one is holding, and they’re both far too polite to let go. Nothing crashes, there’s no error, and there’s no dinner.';
    else if (done) note = 'Dinner’s ready. If you didn’t get them stuck, start again and swap turns after every step. That’s the problem with these bugs: it depends on the timing.';
    else if (state.rule === 'same' && (blocked(state, 'Ana') || blocked(state, 'Ben'))) note = 'One of them is waiting, and that’s fine: the other one has everything, or can get it, and will finish. Same order, no deadlock.';
    return { code: [cookLine(state, 'Ana'), cookLine(state, 'Ben'), stuck ? 'Stuck forever' : done ? 'Both fed' : 'Still going'], note };
  },
};

/* Idempotency */

export const payButton = {
  heading: 'Pay 20 for the tickets',
  start: { key: false, known: false, presses: 0, charges: 0 },
  controls: [
    { label: 'Request', toggles: [['key', 'Send the same key each time']] },
    {
      actions: [
        ['Press “Pay”', ({ key, known, presses, charges }) => ({
          presses: presses + 1,
          // The server only recognises a key it has seen before
          charges: key && known ? charges : charges + 1,
          known: known || key,
        })],
      ],
    },
  ],
  show: ({ key, presses, charges }) => {
    let note = 'The Wi-Fi here is terrible, so the first answer will get lost. Press it, then do what everyone does.';
    if (presses === 1) note = 'The payment went through, but the answer got lost on the way back. All you see is a spinner. Go on, press it again.';
    else if (presses > 1 && charges > 1) note = 'The server has no idea that it’s the same payment, so it was very helpful several times. Start again, and send a key.';
    else if (presses > 1) note = 'The server recognised the key, skipped the payment and returned the first answer. Press it as angrily as you like.';
    return {
      code: [
        presses === 0
          ? 'POST /payments'
          : `POST /payments${key ? '  Idempotency-Key: tickets-81' : ''}   × ${presses}`,
        presses === 0 ? 'you see: a button' : presses === 1 ? 'you see: a spinner' : 'you see: “Thank you!”',
        `taken from your account: ${charges * 20}`,
      ],
      note,
    };
  },
};

/* Distributed systems: the last ticket */

const buy = (city) => (state) => {
  const { cut, rule, sold } = state;
  const other = city === 'Oslo' ? 'Lagos' : 'Oslo';
  if (sold.includes(city) || (!cut && sold.includes(other))) return { last: `${city}: “Sorry, sold out”` };
  if (cut && rule === 'stop') return { last: `${city}: “Please try again later”` };
  return { sold: [...sold, city], last: `${city}: “Enjoy the show!”` };
};

export const lastTicket = {
  heading: 'One seat left, two ticket offices',
  start: { rule: 'stop', cut: true, sold: [], last: null },
  controls: [
    { label: 'If they can’t reach each other', key: 'rule', options: [['stop', 'Stop selling'], ['sell', 'Keep selling']] },
    { label: 'Network', toggles: [['cut', 'The connection between them is down']] },
    { actions: [['Buy in Oslo', buy('Oslo')], ['Buy in Lagos', buy('Lagos')]] },
  ],
  show: ({ rule, cut, sold, last }) => {
    let note = 'Try to buy the seat in both cities. Then change the rule, or fix the connection.';
    if (sold.length > 1) note = 'Two people have the same seat. Everyone was served, and you’ll need an apology and a voucher. For a like button, nobody would mind.';
    else if (last && cut && rule === 'stop') note = 'Nobody gets a wrong answer, because nobody gets an answer. The seat is safe, and so far you’ve sold nothing.';
    else if (sold.length === 1 && cut) note = 'Sold. The other office has no idea. Try to buy it there, too.';
    else if (sold.length === 1) note = 'The offices can talk, so only one of them sells the seat. When the network works, you don’t have to choose.';
    return { code: [`seats sold: ${sold.length} of 1`, last ?? 'Nobody has asked yet'], note };
  },
};

/* URLs */

const ADDRESSES = {
  shop: {
    text: 'https://shop.example:8080/shoes?size=42&colour=red#reviews',
    note: 'Everything up to the path says where to go. The query says what you’d like, and the fragment never leaves your browser.',
  },
  trick: {
    text: 'https://bank.example@login.example/start',
    note: 'Look at the host. Everything before the @ is a user name, so this goes to login.example and not to your bank. Scammers love this one.',
  },
  mail: { text: 'mailto:ana@example.com', note: 'No slashes and no host, but still a URL. The scheme tells your computer which program should deal with it.' },
  book: { text: 'urn:isbn:9780141439518', note: 'This names a book, Pride and Prejudice, without saying where to find a copy. That makes it a URN: a name, not a location.' },
};
const PARTS = ['protocol', 'username', 'hostname', 'port', 'pathname', 'search', 'hash'];

export const takeApart = {
  heading: 'Take an address apart',
  start: { address: 'shop' },
  controls: [
    {
      label: 'Address',
      key: 'address',
      options: [['shop', 'A shop'], ['trick', 'Your bank?'], ['mail', 'An email address'], ['book', 'A book']],
    },
  ],
  show: ({ address }) => {
    const { text, note } = ADDRESSES[address];
    const url = new URL(text);
    return {
      code: [...PARTS.filter((part) => url[part]).map((part) => `${part.padEnd(9)} ${url[part]}`), text],
      note,
    };
  },
};

/* HTTP */

const REQUESTS = {
  get: {
    line: 'GET /orders/7',
    replies: ['200 OK', '200 OK'],
    orders: ['7: tea', '7: tea'],
    note: 'Reading changes nothing, so anyone can repeat it. Browsers, caches and crawlers all count on that.',
  },
  post: {
    line: 'POST /orders  { "item": "cake" }',
    replies: ['201 Created', '201 Created'],
    orders: ['7: tea, 8: cake', '7: tea, 8: cake, 9: cake'],
    note: 'Each POST means “here’s a new one”. Send it twice and there’s twice as much cake, which is only sometimes good news.',
  },
  put: {
    line: 'PUT /orders/7  { "item": "coffee" }',
    replies: ['200 OK', '200 OK'],
    orders: ['7: coffee', '7: coffee'],
    note: 'PUT replaces the whole thing with what you send. Do it ten times and you still have one coffee.',
  },
  patch: {
    line: 'PATCH /orders/7  { "size": "large" }',
    replies: ['200 OK', '200 OK'],
    orders: ['7: tea, large', '7: tea, large'],
    note: 'PATCH changes only the parts you send. This one is safe to repeat, but “make it one size bigger” wouldn’t be, so nobody promises.',
  },
  delete: {
    line: 'DELETE /orders/7',
    replies: ['204 No Content', '404 Not Found'],
    orders: ['none', 'none'],
    note: 'The second answer is different, but the result is the same: it’s gone. That still counts as safe to repeat.',
  },
};

export const sendTwice = {
  heading: 'Send a request, then send it again',
  start: { method: 'get', times: 1 },
  controls: [
    { label: 'Method', key: 'method', options: Object.keys(REQUESTS).map((key) => [key, key.toUpperCase()]) },
    { label: 'How often?', key: 'times', options: [[1, 'Once'], [2, 'Twice']] },
  ],
  show: ({ method, times }) => {
    const { line, replies, orders, note } = REQUESTS[method];
    return {
      code: [...replies.slice(0, times).flatMap((reply) => [`→ ${line}`, `← ${reply}`]), `orders now: ${orders[times - 1]}`],
      note: times === 1 ? 'That’s what one request does. Now send it twice.' : note,
    };
  },
};

/* Security: SQL injection */

const CUSTOMERS = ['Ana', 'Ben', 'Chidi'];
const NAMES = { ana: 'Ana', sly: "x' OR '1'='1" };

export const loginForm = {
  heading: 'Look up a customer',
  start: { name: 'ana', how: 'glue' },
  controls: [
    { label: 'Someone types', key: 'name', options: [['ana', 'Ana'], ['sly', NAMES.sly]] },
    { label: 'Your code', key: 'how', options: [['glue', 'Glues it into the query'], ['safe', 'Sends it separately']] },
  ],
  show: ({ name, how }) => {
    const typed = NAMES[name];
    const tricked = how === 'glue' && name === 'sly';
    const found = tricked ? CUSTOMERS : CUSTOMERS.filter((customer) => customer === typed);
    return {
      code: [
        how === 'glue' ? `SELECT * FROM customers WHERE name = '${typed}'` : 'SELECT * FROM customers WHERE name = $1',
        ...(how === 'safe' ? [`$1 is the text: ${typed}`] : []),
        `found: ${found.join(', ') || 'nobody'}`,
      ],
      note: tricked
        ? 'One quote mark ended the name early, and the rest became part of your query. Is 1 equal to 1? It is, for every customer you have.'
        : name === 'sly'
          ? 'Nobody has that name, which is a relief. The database never mistook the text for instructions.'
          : 'Works perfectly. Both versions do, with polite customers, so your tests may never tell you the difference.',
    };
  },
};

/* Rainbow tables. The values are real: the first 12 characters of SHA-256(salt + password). */

const HASHES = {
  common: { text: '123456', plain: '8d969eef6eca', Ana: '6f79682a14f6', Ben: '2a98be2c8f4b' },
  long: { text: 'purple otter sings at noon', plain: 'ca1474262bab', Ana: '569ce5ad040e', Ben: 'b44976e5f5c6' },
};

export const lookup = {
  heading: 'Ana and Ben chose the same password',
  start: { password: 'common', salted: false },
  controls: [
    { label: 'Password', key: 'password', options: Object.entries(HASHES).map(([key, { text }]) => [key, text]) },
    { label: 'Storage', toggles: [['salted', 'Add a different salt for each person']] },
  ],
  show: ({ password, salted }) => {
    const hash = HASHES[password];
    const found = password === 'common' && !salted;
    return {
      code: [
        `Ana  ${salted ? 'salt k7Qp  ' : ''}${salted ? hash.Ana : hash.plain}…`,
        `Ben  ${salted ? 'salt x9Tz  ' : ''}${salted ? hash.Ben : hash.plain}…`,
        found ? `In the thief’s table: yes, it’s ${hash.text}` : 'In the thief’s table: no',
      ],
      note: found
        ? 'The thief looks it up once and has them both. Notice that you can see they match without knowing the password.'
        : salted && password === 'common'
          ? 'The table is useless now, and nobody can tell that they match. But 123456 is still everybody’s first guess, so a salt isn’t enough by itself. You need a slow hash, too.'
          : salted
            ? 'Different every time, and too long to guess. This is what you’re after.'
            : 'It’s too unusual to be in the table. But both hashes are the same, so whoever finds out Ana’s has Ben’s for free.',
    };
  },
};

/* Databases: a transaction */

export const transfer = {
  heading: 'Ana pays Ben 40',
  start: { crash: true, safe: false },
  controls: [
    { label: 'Settings', toggles: [['crash', 'The server crashes halfway'], ['safe', 'Use a transaction']] },
  ],
  show: ({ crash, safe }) => {
    const ana = crash && safe ? 100 : 60;
    const ben = crash ? 0 : 40;
    return {
      code: [
        ...(safe ? ['BEGIN'] : []),
        'Ana: 100 − 40',
        crash ? '⚡ crash' : 'Ben: 0 + 40',
        ...(safe ? [crash ? 'ROLLBACK' : 'COMMIT'] : []),
        `Ana has ${ana}, Ben has ${ben}, together ${ana + ben}`,
      ],
      note: !crash
        ? 'All good, with or without a transaction. That’s why this bug gets through testing.'
        : safe
          ? 'The database undid the first half when it woke up. Nobody paid and nobody lost anything, so you can simply try again.'
          : 'Forty has left the building. Ana paid, Ben got nothing, and the database thinks everything’s fine.',
    };
  },
};

/* Resilience: a circuit breaker */

const TRIPS_AT = 3;

const call = ({ down, breaker, fails }) => {
  if (breaker === 'open') return { last: 'Refused at once, 0 seconds. Shows the bestsellers instead' };
  if (!down) return { breaker: 'closed', fails: 0, recovered: breaker === 'half-open', last: 'Answered, 0.1 seconds' };
  const count = fails + 1;
  return {
    fails: count,
    breaker: breaker === 'half-open' || count >= TRIPS_AT ? 'open' : 'closed',
    last: 'Gave up after 5 seconds',
  };
};

export const breaker = {
  heading: 'Ask the recommendations service',
  start: { down: true, breaker: 'closed', fails: 0, recovered: false, last: null },
  controls: [
    { label: 'Service', toggles: [['down', 'The service is down']] },
    {
      actions: [
        ['Call it', call],
        ['Wait 30 seconds', ({ breaker: now }) => (now === 'open' ? { breaker: 'half-open', last: null } : { last: null })],
      ],
    },
  ],
  show: ({ down, breaker: now, fails, recovered, last }) => {
    let note = `Call it a few times. After ${TRIPS_AT} failures in a row, the breaker opens.`;
    if (now === 'half-open') note = 'Time for a test. It’ll let one call through, and decide from there.';
    else if (now === 'open') note = 'The breaker’s open. Your users get plan B immediately, and the poor service gets some peace to recover. Fix it, wait, and call again.';
    else if (last && !down && recovered) note = 'Everything’s back to normal, and nobody had to press a button.';
    else if (last && !down) note = 'All is well. The breaker’s closed, which means that calls get through. Now break the service.';
    else if (fails > 0) note = 'Five seconds, and nothing to show for it. Now imagine a thousand people doing this at once.';
    return { code: [`breaker: ${now}`, `failures in a row: ${fails}`, last ?? 'Ready'], note };
  },
};

/* Byte order */

const toBytes = (value) => [24, 16, 8, 0].map((shift) => (value >>> shift) & 255);
const hex = (bytes) => bytes.map((byte) => byte.toString(16).padStart(2, '0')).join(' ');
const ordered = (bytes, order) => (order === 'big' ? bytes : [...bytes].reverse());
const ORDERS = [['big', 'Big end first'], ['little', 'Little end first']];

export const byteOrder = {
  heading: 'Write it down, and let someone else read it',
  start: { value: 1, write: 'little', read: 'big' },
  controls: [
    { label: 'Number', key: 'value', options: [[1, '1'], [1000, '1,000'], [0x12345678, '305,419,896']] },
    { label: 'The writer puts', key: 'write', options: ORDERS },
    { label: 'The reader expects', key: 'read', options: ORDERS },
  ],
  show: ({ value, write, read }) => {
    const stored = ordered(toBytes(value), write);
    const result = ordered(stored, read).reduce((total, byte) => total * 256 + byte, 0);
    return {
      code: [`the number: ${hex(toBytes(value))}`, `in memory:  ${hex(stored)}`, `they read:  ${result.toLocaleString('en-GB')}`],
      note: result === value
        ? 'They agree, so it works. Notice that it doesn’t matter which order they agreed on.'
        : 'Every byte arrived safely, and the answer is still nonsense. Nothing failed, so nothing will warn you.',
    };
  },
};

/* The Turing test: a very small ELIZA */

const REFLECT = { my: 'your', me: 'you', i: 'you', am: 'are', your: 'my', you: 'I' };
const reflect = (text) => text.split(' ').map((word) => REFLECT[word.toLowerCase()] ?? word).join(' ');
const RULES = [
  { pattern: /^i feel (.+)$/i, name: 'I feel …', reply: ([, x]) => `Why do you feel ${reflect(x)}?` },
  { pattern: /^my (.+)$/i, name: 'My …', reply: ([, x]) => `Why do you say your ${reflect(x)}?` },
  { pattern: /^are you (.+)\?$/i, name: 'Are you …?', reply: ([, x]) => `Would it matter to you if I were ${reflect(x)}?` },
  { pattern: /.*/, name: 'anything else', reply: () => 'I see. Please go on.' },
];
const MESSAGES = ['I feel tired of my build', 'My tests hate me', 'Are you a real person?', 'The moon is made of YAML'];

export const eliza = {
  heading: 'Talk to someone who cares',
  start: { message: MESSAGES[0], peek: false },
  controls: [
    { label: 'You say', key: 'message', options: MESSAGES.map((message) => [message, message]) },
    { label: 'Options', toggles: [['peek', 'Look behind the curtain']] },
  ],
  show: ({ message, peek }) => {
    const rule = RULES.find(({ pattern }) => pattern.test(message));
    return {
      code: [`You: ${message}`, ...(peek ? [`rule: ${rule.name}`] : []), `Doctor: ${rule.reply(message.match(rule.pattern))}`],
      note: peek
        ? `That’s all of it: ${RULES.length} rules and a few swapped words. It understands nothing, and it’s a better listener than some people you’ve met.`
        : 'Thoughtful, isn’t it? Now look behind the curtain.',
    };
  },
};
