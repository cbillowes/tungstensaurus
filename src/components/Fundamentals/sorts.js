/**
 * Each sort records a frame for every comparison or move:
 * { values, active: [positions being looked at], comparisons }
 */
function recorder(start) {
  const values = [...start];
  const frames = [{ values: [...values], active: [], comparisons: 0 }];
  let comparisons = 0;
  const record = (...active) => frames.push({ values: [...values], active, comparisons });
  return {
    values,
    record,
    /** Is the value at a larger than the one at b? */
    larger(a, b) {
      comparisons += 1;
      record(a, b);
      return values[a] > values[b];
    },
    swap(a, b) {
      if (a === b) return;
      [values[a], values[b]] = [values[b], values[a]];
      record(a, b);
    },
    done() {
      record();
      return frames;
    },
  };
}

function bubble(start) {
  const list = recorder(start);
  let end = start.length - 1;
  while (end > 0) {
    let lastSwap = 0;
    for (let i = 0; i < end; i += 1) {
      if (list.larger(i, i + 1)) {
        list.swap(i, i + 1);
        lastSwap = i;
      }
    }
    end = lastSwap;
  }
  return list.done();
}

function insertion(start) {
  const list = recorder(start);
  for (let i = 1; i < start.length; i += 1) {
    for (let j = i; j > 0 && list.larger(j - 1, j); j -= 1) list.swap(j - 1, j);
  }
  return list.done();
}

function merge(start) {
  const list = recorder(start);
  const sort = (from, to) => {
    if (to - from < 2) return;
    const middle = Math.floor((from + to) / 2);
    sort(from, middle);
    sort(middle, to);
    const merged = [];
    let [left, right] = [from, middle];
    while (left < middle && right < to) {
      merged.push(list.values[list.larger(left, right) ? right++ : left++]);
    }
    merged.push(...list.values.slice(left, middle), ...list.values.slice(right, to));
    merged.forEach((value, i) => { list.values[from + i] = value; });
    list.record(...merged.map((_, i) => from + i));
  };
  sort(0, start.length);
  return list.done();
}

function quick(start) {
  const list = recorder(start);
  const sort = (from, to) => {
    if (from >= to) return;
    let split = from;
    for (let i = from; i < to; i += 1) {
      if (!list.larger(i, to)) {
        list.swap(i, split);
        split += 1;
      }
    }
    list.swap(split, to);
    sort(from, split - 1);
    sort(split + 1, to);
  };
  sort(0, start.length - 1);
  return list.done();
}

export const SORTS = { bubble, insertion, merge, quick };
