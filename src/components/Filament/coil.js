// Geometry for a coiled wire bent into a W.
const W = [[40, 50], [150, 345], [260, 130], [370, 345], [480, 50]];
const TURNS = 72;
const STEPS = 7; // points per half turn
const RADIUS = 13;

/** Chaikin's corner cutting: rounds the bends of the W. */
function smooth(points, rounds) {
  let out = points;
  for (let r = 0; r < rounds; r += 1) {
    const next = [out[0]];
    for (let i = 0; i < out.length - 1; i += 1) {
      const [[ax, ay], [bx, by]] = [out[i], out[i + 1]];
      // Cut close to the corner so the W keeps its shape.
      const cut = r === 0 ? 0.12 : 0.25;
      next.push([ax + (bx - ax) * cut, ay + (by - ay) * cut]);
      next.push([bx - (bx - ax) * cut, by - (by - ay) * cut]);
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
}

function sampler(points) {
  const lengths = [0];
  for (let i = 1; i < points.length; i += 1) {
    const [a, b] = [points[i - 1], points[i]];
    lengths.push(lengths[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = lengths[lengths.length - 1];
  return (t) => {
    const d = Math.min(Math.max(t, 0), 1) * total;
    let i = 1;
    while (i < lengths.length - 1 && lengths[i] < d) i += 1;
    const [a, b] = [points[i - 1], points[i]];
    const span = lengths[i] - lengths[i - 1] || 1;
    const k = (d - lengths[i - 1]) / span;
    return {
      x: a[0] + (b[0] - a[0]) * k,
      y: a[1] + (b[1] - a[1]) * k,
      tx: (b[0] - a[0]) / span,
      ty: (b[1] - a[1]) / span,
    };
  };
}

/** Returns the near and far side of each half of the coil. */
function build() {
  const at = sampler(smooth(W, 4));
  const halves = [{ front: '', back: '' }, { front: '', back: '' }];
  const segments = TURNS * 2;
  for (let s = 0; s < segments; s += 1) {
    let d = '';
    for (let i = 0; i <= STEPS; i += 1) {
      const turn = (s + i / STEPS) / segments;
      const angle = Math.PI * (s + i / STEPS);
      const { x, y, tx, ty } = at(turn);
      const across = RADIUS * Math.cos(angle);
      const along = RADIUS * 0.4 * Math.sin(angle);
      const px = x - ty * across + tx * along;
      const py = y + tx * across + ty * along;
      d += `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    halves[s < segments / 2 ? 0 : 1][s % 2 ? 'back' : 'front'] += d;
  }
  return halves;
}

export const coil = build();
