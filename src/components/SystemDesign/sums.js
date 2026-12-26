// The arithmetic behind the small tools on the System design pages.

const MINUTES_IN_30_DAYS = 30 * 24 * 60;

/** Uptime of a chain where every part has to work, and each part may have spare copies. */
export function uptime({ parts, each, copies }) {
  const total = (1 - (1 - each) ** copies) ** parts;
  return { total, minutesDown: (1 - total) * MINUTES_IN_30_DAYS };
}

export function duration(minutes) {
  if (minutes < 1) return 'less than a minute';
  if (minutes < 90) return `about ${Math.round(minutes)} minutes`;
  return `about ${(minutes / 60).toFixed(1)} hours`;
}

/** Copies of the application needed at the busiest moment, plus one spare. */
export function capacity({ people, requests, peak, perServer }) {
  const average = (people * requests) / 86_400;
  const busiest = average * peak;
  return { average, busiest, servers: Math.ceil(busiest / perServer) + 1 };
}

const REQUESTS = 60;
const NORMAL = 6; // How many turns a healthy server takes to answer.
const SLOW = 30;

/**
 * Sends one request per turn to three servers. The third is healthy, slow or
 * broken. A broken server answers straight away, with an error.
 */
export function balance({ method, third, checks }) {
  const servers = ['A', 'B', 'C'].map((name) => ({ name, sent: 0, busyUntil: [] }));
  const available = third === 'broken' && checks ? servers.slice(0, 2) : servers;
  let last = -1;

  for (let turn = 0; turn < REQUESTS; turn += 1) {
    servers.forEach((server) => {
      server.busyUntil = server.busyUntil.filter((until) => until > turn);
    });
    // Starting after the last server used means ties are shared out fairly.
    const order = available.map((_, i) => (last + 1 + i) % available.length);
    last =
      method === 'turns'
        ? order[0]
        : order.reduce((best, i) =>
            available[i].busyUntil.length < available[best].busyUntil.length ? i : best,
          );
    const server = available[last];
    server.sent += 1;
    if (server.name !== 'C' || third === 'healthy') server.busyUntil.push(turn + NORMAL);
    else if (third === 'slow') server.busyUntil.push(turn + SLOW);
  }
  return { total: REQUESTS, servers: servers.map(({ name, sent }) => ({ name, sent })) };
}
