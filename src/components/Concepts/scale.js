/* Models behind the demos on the scalability and autoscaling pages. */

const number = (value) => value.toLocaleString('en-GB');
const decimals = (value, digits = 1) => value.toLocaleString('en-GB', { maximumFractionDigits: digits });

/* Autoscaling */

const PER_SERVER = 100;
const TARGET = 70;
const CROWDS = {
  slowly: [100, 200, 300, 400, 500, 600, 600, 600],
  suddenly: [100, 100, 800, 800, 800, 800, 800, 800],
};

export const crowd = {
  heading: 'Here they come',
  start: { crowd: 'slowly', least: 2, delay: 1 },
  controls: [
    { label: 'The crowd arrives', key: 'crowd', options: [['slowly', 'Slowly'], ['suddenly', 'All at once']] },
    { label: 'Always keep at least', key: 'least', options: [[2, '2 servers'], [8, '8 servers']] },
    { label: 'A new server is ready after', key: 'delay', options: [[1, '1 minute'], [3, '3 minutes']] },
  ],
  show: ({ crowd: shape, least, delay }) => {
    const demand = CROWDS[shape];
    const minutes = demand.map((requests, minute) => {
      const seen = demand[Math.max(0, minute - delay)];
      const servers = Math.max(least, Math.ceil(seen / TARGET));
      return { requests, servers, lost: Math.max(0, requests - servers * PER_SERVER) };
    });
    const lost = minutes.reduce((total, minute) => total + minute.lost, 0) * 60;
    let note = 'Nobody noticed a thing. The crowd grew no faster than your servers did.';
    if (lost > 0 && shape === 'suddenly') note = 'The scaling worked, and it was late. It can only react to a crowd that’s already here. If you know they’re coming, start the servers first.';
    else if (lost > 0) note = 'Even a slow crowd wins if your servers take their time. Often the best fix is an application that starts faster.';
    else if (least === 8) note = 'Nobody was turned away, because you paid for eight servers all along. That isn’t scaling, but it is a good night’s sleep.';
    return {
      code: [
        'min  requests/s  servers  turned away',
        ...minutes.map(({ requests, servers, lost: away }, i) =>
          `${String(i + 1).padStart(3)}  ${String(requests).padStart(10)}  ${String(servers).padStart(7)}  ${String(away).padStart(11)}`),
        `Turned away in total: ${number(lost)}`,
      ],
      note,
    };
  },
};

/* Architectures: a queue */

const CAPACITY = 100;
const ARRIVALS = {
  steady: [80, 80, 80, 80, 80, 80],
  burst: [80, 300, 80, 80, 80, 0],
  flood: [150, 150, 150, 150, 150, 150],
};

export const queue = {
  heading: 'You can handle 100 orders a minute',
  start: { arrivals: 'burst', later: false },
  controls: [
    { label: 'Orders arrive', key: 'arrivals', options: [['steady', '80 a minute'], ['burst', 'With one big burst'], ['flood', '150 a minute, all day']] },
    { label: 'Your system', toggles: [['later', 'Put orders in a queue first']] },
  ],
  show: ({ arrivals, later }) => {
    let waiting = 0;
    let failed = 0;
    const lines = ARRIVALS[arrivals].map((orders, i) => {
      const todo = waiting + orders;
      const done = Math.min(CAPACITY, todo);
      const rest = todo - done;
      if (later) waiting = rest;
      else failed += rest;
      return `minute ${i + 1}: ${String(orders).padStart(3)} in, ${String(done).padStart(3)} done, ${rest} ${later ? 'waiting' : 'failed'}`;
    });
    let note = 'Everything fits, so a queue would only be one more thing to look after.';
    if (arrivals === 'burst') {
      note = later
        ? 'The same servers and the same burst, and nobody saw an error. Some people just wait a few minutes longer. You bought time instead of machines.'
        : 'One bad minute, and 200 people saw an error. The next minute, your servers were bored again.';
    } else if (arrivals === 'flood') {
      note = later
        ? 'The queue grows every minute and never gets shorter. A queue smooths out bumps. It doesn’t give you more capacity, it just makes the bad news arrive later.'
        : 'A third of your customers fail, every minute. This isn’t a bump, so you need more capacity.';
    }
    return { code: [...lines, later ? `Lost: 0, still waiting: ${waiting}` : `Lost: ${failed}`], note };
  },
};

/* Serverless or always on? */

const PER_MILLION = 1;
const SERVER = 30;
const PEAK = 3;
const SERVER_RATE = 300;
const SECONDS_IN_MONTH = 30 * 86400;

export const bill = {
  heading: 'Who’s cheaper this month?',
  start: { requests: 1e5 },
  controls: [
    { label: 'Requests a month', key: 'requests', options: [[1e5, '100,000'], [1e7, '10 million'], [1e8, '100 million'], [1e9, 'A billion']] },
  ],
  show: ({ requests }) => {
    const functions = (requests / 1e6) * PER_MILLION;
    const servers = Math.max(2, Math.ceil(((requests / SECONDS_IN_MONTH) * PEAK) / SERVER_RATE));
    const always = servers * SERVER;
    const winner = functions < always ? 'functions' : 'servers';
    return {
      code: [
        `on average: ${decimals(requests / SECONDS_IN_MONTH, 2)} requests a second`,
        `functions:  $${functions < 1 ? functions.toFixed(2) : number(functions)}`,
        `${servers} servers:  $${always}`,
        `Cheaper: ${winner}`,
      ],
      note: `${winner === 'functions'
        ? 'Paying for each request is hard to beat when there are few of them. The servers would spend most of the month staring at the wall.'
        : 'You’re busy all day, so renting by the request gets expensive. It may still be worth it if it saves you looking after servers, because you cost money too.'} (Round numbers: $1 per million short requests, $30 per small server, and always two or more. Check your own cloud’s prices.)`,
    };
  },
};

/* Load balancers: trying a new version on a few people */

const A_MINUTE = 20000;
const FAILS = 0.2;

export const canary = {
  heading: 'Your new version has a bug',
  start: { share: 100, notice: 10 },
  controls: [
    { label: 'Send the new version', key: 'share', options: [[1, '1% of requests'], [10, '10%'], [100, 'All of them']] },
    { label: 'You notice after', key: 'notice', options: [[2, '2 minutes'], [10, '10 minutes'], [60, 'An hour']] },
  ],
  show: ({ share, notice }) => {
    const sent = (A_MINUTE * share * notice) / 100;
    const failed = Math.round(sent * FAILS);
    return {
      code: [`requests to the new version: ${number(sent)}`, `One in five fails: ${number(failed)} errors`],
      note: share === 100
        ? 'Everyone found your bug for you. They’ll mention it.'
        : `With everyone on the new version, it would have been ${number((failed * 100) / share)}. The bug is the same. You just introduced it to fewer people.`,
    };
  },
};

/* Networks: distance */

const PLACES = {
  frankfurt: ['Frankfurt', 640],
  newYork: ['New York', 5570],
  capeTown: ['Cape Town', 9670],
  sydney: ['Sydney', 17000],
};
const KM_PER_MS = 200;
const TRIPS = { 1: 'one request', 4: 'a new secure connection, and one request', 30: '30 requests, one after another' };

export const distance = {
  heading: 'Your user is in London. Where’s your server?',
  start: { place: 'frankfurt', trips: 1 },
  controls: [
    { label: 'Server', key: 'place', options: Object.entries(PLACES).map(([key, [name]]) => [key, name]) },
    { label: 'Trips there and back', key: 'trips', options: [[1, '1'], [4, '4'], [30, '30']] },
  ],
  show: ({ place, trips }) => {
    const [name, km] = PLACES[place];
    const trip = (2 * km) / KM_PER_MS;
    const total = trip * trips;
    let note = 'That’s quick enough to feel instant.';
    if (total > 1000) note = 'More than a second, and nobody has done any work yet. A faster server won’t help, because it’s the journey. Make fewer trips.';
    else if (total > 100) note = 'People can feel this. Move closer, or make fewer trips.';
    return {
      code: [
        `London to ${name}: ${number(km)} km`,
        `there and back: ${decimals(trip)} ms at best`,
        `${TRIPS[trips]}: ${number(Math.round(total))} ms`,
      ],
      note: `${note} (That’s the speed of light in glass, in a straight line. Real networks are slower.)`,
    };
  },
};

/* Caching at scale: hit rate */

const TRAFFIC = 10000;
const DATABASE_LIMIT = 1000;

export const hitRate = {
  heading: `${number(TRAFFIC)} requests a second`,
  start: { rate: 99, restarted: false },
  controls: [
    { label: 'Answered by the cache', key: 'rate', options: [[80, '80%'], [95, '95%'], [98, '98%'], [99, '99%']] },
    { label: 'Event', toggles: [['restarted', 'Someone restarts the cache']] },
  ],
  show: ({ rate, restarted }) => {
    const load = restarted ? TRAFFIC : (TRAFFIC * (100 - rate)) / 100;
    let note = 'The database is relaxed. Now try 98%. It sounds like the same number.';
    if (restarted) note = 'The cache is empty, so everybody goes to the database at once. If it can’t survive that, your cache isn’t a nice extra any more. It’s holding up the building.';
    else if (load > DATABASE_LIMIT) note = 'Four out of five sounds good, and the database is on fire.';
    else if (rate === 98) note = 'One percent less in the cache, and twice as much work for the database. Watch the misses, not the hits.';
    else if (rate === 95) note = 'Still fine, with five times the work it had at 99%.';
    return {
      code: [
        `to the database: ${number(load)} a second`,
        `it can handle:   ${number(DATABASE_LIMIT)} a second`,
        load > DATABASE_LIMIT ? 'Too much' : `Busy: ${Math.round((load / DATABASE_LIMIT) * 100)}%`,
      ],
      note,
    };
  },
};

/* Databases at scale: choosing a shard key */

const SHARD_KEYS = {
  country: {
    share: [64, 21, 9, 6],
    visits: 1,
    note: 'Most of your customers live in one country, so one database does most of the work and the others keep it company.',
  },
  date: {
    share: [0, 0, 0, 100],
    visits: 4,
    note: 'Every new order goes to the newest one. You bought four databases and you’re using one. And one customer’s orders are spread over all of them.',
  },
  customer: {
    share: [26, 24, 25, 25],
    visits: 1,
    note: 'Nicely spread, and each customer’s orders are in one place. But “what did we sell today?” now has to ask all four. There’s always something.',
  },
};

export const shards = {
  heading: 'Split the orders over four databases',
  start: { key: 'country' },
  controls: [
    { label: 'Decide by', key: 'key', options: [['country', 'Country'], ['date', 'Date'], ['customer', 'Customer number']] },
  ],
  show: ({ key }) => {
    const { share, visits, note } = SHARD_KEYS[key];
    return {
      code: [
        'Where today’s new orders go:',
        ...share.map((percent, i) => `${i + 1} ${'█'.repeat(Math.round(percent / 5)).padEnd(20, '·')} ${percent}%`),
        `To show one customer’s orders, ask ${visits === 1 ? '1 database' : `${visits} databases`}`,
      ],
      note,
    };
  },
};

/* Microservices: the slowest one wins */

const SLOW = 0.01;

export const slowest = {
  heading: 'Each service is slow once in a hundred times',
  start: { services: 1 },
  controls: [
    { label: 'Services needed for one page', key: 'services', options: [[1, '1'], [5, '5'], [20, '20'], [100, '100']] },
  ],
  show: ({ services }) => {
    const slow = (1 - (1 - SLOW) ** services) * 100;
    const notes = {
      1: 'One in a hundred. You can live with that.',
      5: 'Each team’s dashboard still says 99% fast. Your users have a different dashboard.',
      20: 'Nearly one page in five is slow, and every single team is meeting its target.',
      100: 'Most pages are slow now. The rare case has become the normal one, and nobody did anything wrong.',
    };
    return {
      code: [`every service is fast: ${decimals(100 - slow)}%`, `Slow pages: ${decimals(slow)}%`],
      note: `${notes[services]} (The page asks them all at the same time, and waits for the last one.)`,
    };
  },
};

/* Big data: reading less */

const TABLE_GB = 1000;
const COLUMNS = 50;
const NEEDED = 2;
const MONTHS = 25;
const GB_PER_SECOND = 1;
const PER_TB = 5;

export const readLess = {
  heading: 'What was the average order last month?',
  start: { columns: false, months: false, workers: 1 },
  controls: [
    { label: 'How it’s stored', toggles: [['columns', 'Column by column'], ['months', 'In a folder for each month']] },
    { label: 'Workers', key: 'workers', options: [[1, '1'], [10, '10'], [100, '100']] },
  ],
  show: ({ columns, months, workers }) => {
    const gb = TABLE_GB * (columns ? NEEDED / COLUMNS : 1) * (months ? 1 / MONTHS : 1);
    const cost = (gb / 1000) * PER_TB;
    let note = 'You need two columns from one month, and it read everything: 50 columns, 25 months.';
    if (columns && months) note = 'Same question, same answer, and 625 times less to read. You could run this on your laptop, and nobody would have to say “cluster”.';
    else if (columns) note = 'It only opened the two columns it needed. That’s why big data tools store tables sideways.';
    else if (months) note = 'It skipped 24 folders without looking inside. The cheapest data is the data you don’t read.';
    else if (workers > 1) note = 'It’s faster, and it costs exactly the same, because you’re still reading everything. You’ve only done the wrong thing in parallel.';
    return {
      code: [
        `reads: ${decimals(gb)} GB of ${number(TABLE_GB)} GB`,
        `takes: ${decimals(gb / GB_PER_SECOND / workers, 2)} seconds`,
        `costs: $${cost.toFixed(cost < 0.01 ? 3 : 2)}`,
      ],
      note: `${note} (Assumes 1 GB a second for each worker, and $5 for each terabyte you read.)`,
    };
  },
};
