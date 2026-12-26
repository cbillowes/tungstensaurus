// Ids are saved in the reader's browser, so renaming one forgets that answer.
export const TIMES = [
  { id: 'ten', name: '10 minutes' },
  { id: 'thirty', name: '30 minutes' },
  { id: 'hour', name: 'An hour' },
];

export const MOMENTS = [
  { id: 'coffee', name: 'With my first coffee', cue: 'After I pour my first coffee' },
  { id: 'before', name: 'Before I open chat', cue: 'Before I open chat at work' },
  { id: 'lunch', name: 'After lunch', cue: 'After I finish my lunch' },
  { id: 'shutdown', name: 'At the end of work', cue: 'Before I close my laptop for the day' },
];

// `daily` finishes a sentence that starts with the moment and "I’ll".
export const FOCUSES = [
  {
    id: 'code',
    name: 'My code',
    daily: {
      ten: 'read one function in a library I use and work out what it does',
      thirty: 'solve one small exercise by hand, then compare it with someone else’s answer',
      hour: 'build one piece of a tiny project that teaches me something new',
    },
    tiny: 'Read one page of the docs.',
    weekly: 'Use something you learnt in real code.',
    monthly: 'Reread code you wrote a month ago and improve one thing.',
  },
  {
    id: 'design',
    name: 'System design',
    daily: {
      ten: 'read about one idea, such as caching, and find where my own system uses it',
      thirty: 'sketch how one feature works, from the button to the database',
      hour: 'design a small system, then list three ways it could break',
    },
    tiny: 'Look at one diagram and ask what happens if a box disappears.',
    weekly: 'Read an incident report and ask whether it could happen to you.',
    monthly: 'Write a one-page design for a real problem and ask someone to pick holes in it.',
  },
  {
    id: 'ai',
    name: 'Working with AI',
    daily: {
      ten: 'explain a piece of AI-written code, line by line, without asking the AI',
      thirty: 'solve one problem myself, then ask AI to review my answer',
      hour: 'hand AI a small task with clear limits, then review it like a stranger’s pull request',
    },
    tiny: 'Write down one thing AI got wrong this week.',
    weekly: 'Share one thing that worked, and one that didn’t, with your team.',
    monthly: 'Retry a task AI failed at. Either it has improved or you’ve learnt a limit.',
  },
  {
    id: 'people',
    name: 'Working with people',
    daily: {
      ten: 'give one code review comment that teaches something, or says what’s good',
      thirty: 'write up one decision so that someone who missed the meeting can follow it',
      hour: 'pair with someone and let them drive',
    },
    tiny: 'Thank someone, and say exactly what for.',
    weekly: 'Ask one person what would make working with you easier.',
    monthly: 'Teach something in a short talk, a post or a chat over lunch.',
  },
  {
    id: 'rest',
    name: 'Not burning out',
    daily: {
      ten: 'walk round the block and leave my phone behind',
      thirty: 'move about, outside if the weather is on speaking terms with me',
      hour: 'do something I enjoy that has no screen and no metrics',
    },
    tiny: 'Stand up, stretch and drink some water.',
    weekly: 'Keep one whole day free of work and work-shaped hobbies.',
    monthly: 'Ask what’s draining you, and drop or change one thing.',
  },
];

export function cheer(days) {
  if (days === 0) return 'Come back and press this after your first go.';
  if (days === 1) return '1 day done. That’s the hardest one.';
  if (days < 7) return `${days} days done. A seedling!`;
  if (days < 30) return `${days} days done. It has roots now.`;
  if (days < 100) return `${days} days done. That’s a proper little tree.`;
  return `${days} days done. People are asking for cuttings.`;
}
