export const DAYS = 4;

/** Each task takes a day. `done` is what happens if you do it, `skipped` if you don't. */
export const TASKS = [
  {
    id: 'customers',
    name: 'Talk to three customers',
    done: 'They wanted one spreadsheet for their accountant, not a zip of 300 PDFs. You change the plan before it costs anything.',
    skipped: 'You shipped a beautiful zip of 300 PDFs. Their accountant wanted a spreadsheet.',
  },
  {
    id: 'design',
    name: 'Sketch the design and let someone poke holes in it',
    done: 'A teammate asks what happens with 50,000 invoices. You move the work to a background job.',
    skipped: 'Your biggest customer exports 50,000 invoices and the whole app slows to a crawl.',
  },
  {
    id: 'review',
    name: 'Review the AI’s draft properly',
    done: 'You spot that changing the ID in the URL downloads someone else’s invoices. That was close.',
    skipped: 'Changing the ID in the URL downloads someone else’s invoices. A customer finds out before you do.',
  },
  {
    id: 'tests',
    name: 'Test the awkward cases',
    done: 'Refunds were being added instead of subtracted. Now they aren’t.',
    skipped: 'Refunds are added instead of subtracted. The accountants are not amused.',
  },
  {
    id: 'rollout',
    name: 'Release it to a few customers first',
    done: 'A few customers find the first bug. You switch the feature off in seconds and fix it over coffee.',
    skipped: 'Everyone gets the first bug at the same time, and undoing it takes the whole afternoon.',
  },
  {
    id: 'alerts',
    name: 'Add monitoring and an alert',
    done: 'Exports start failing on Saturday. You get an alert, not an angry email.',
    skipped: 'Exports fail all weekend. You learn about it on Monday, from your manager.',
  },
  {
    id: 'animation',
    name: 'Perfect the loading animation',
    tempting: true,
    done: 'It’s gorgeous. The export takes two seconds, so nobody has seen the good part.',
    skipped: 'Nobody noticed.',
  },
  {
    id: 'rewrite',
    name: 'Rewrite the invoice code while you’re in there',
    tempting: true,
    done: 'After a day it’s half rewritten, so now you have two versions of the invoice code.',
    skipped: 'It’s still ugly and it still works. You add a ticket and move on.',
  },
];

export function verdict(picked) {
  const wasted = TASKS.filter(({ id, tempting }) => tempting && picked.includes(id)).length;
  if (!picked.includes('review')) return 'It’s live, and so is a data leak.';
  if (wasted) return 'It’s live. Parts of it are very shiny.';
  return 'It’s live, and nothing that went wrong is a disaster.';
}
