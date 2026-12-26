const CHANGES = {
  tax: { who: 'Finance', what: 'a new tax rate', file: 'InvoiceCalculator' },
  layout: { who: 'Marketing', what: 'the new logo', file: 'InvoicePrinter' },
  email: { who: 'Operations', what: 'a different email provider', file: 'InvoiceMailer' },
};

export const singleResponsibility = {
  heading: 'Somebody wants a change',
  start: { change: 'layout', split: false },
  controls: [
    {
      label: 'What do they want?',
      key: 'change',
      options: [['tax', 'A new tax rate'], ['layout', 'A new logo'], ['email', 'A new email provider']],
    },
    { label: 'How is the code organised?', key: 'split', options: [[false, 'One big Invoice class'], [true, 'Three small classes']] },
  ],
  show: ({ change, split }) => {
    const { who, what, file } = CHANGES[change];
    const others = Object.values(CHANGES).filter((c) => c.file !== file);
    return {
      code: [
        `${who} asks for ${what}`,
        `You open:         ${split ? file : 'Invoice'}`,
        `You could break:  ${split ? file : 'tax, printing and email'}`,
      ],
      note: split
        ? `${others.map((c) => c.who).join(' and ')} will never know you were there. That’s the goal.`
        : change === 'layout'
          ? 'A logo change, in the same file as the tax calculation. Sleep well.'
          : 'Three departments share this file, and any of them can break it for the other two.',
    };
  },
};

const DISCOUNTS = ['student', 'birthday', 'Black Friday', 'the CEO’s cousin'];

export const openClosed = {
  heading: 'Marketing has had another idea',
  start: { style: 'if', added: 0 },
  controls: [
    { label: 'How are discounts written?', key: 'style', options: [['if', 'One long if'], ['rules', 'A list of rules']] },
    { actions: [['Add a discount', ({ added }) => ({ added: Math.min(added + 1, DISCOUNTS.length) })]] },
  ],
  show: ({ style, added }) => {
    const names = DISCOUNTS.slice(0, added);
    if (!added) return { code: [], note: 'Members get 10% off, it works, and it’s tested. Now add a discount.' };
    return {
      code: [
        ...names.map((name) => (style === 'if' ? `priceFor(): edited, for ${name}` : `rules: one added, for ${name}`)),
        `Times you changed tested code: ${style === 'if' ? added : 0}`,
      ],
      note:
        added === DISCOUNTS.length
          ? 'That’s all of them. Until Thursday.'
          : style === 'if'
            ? 'Each time, every existing discount is one typo away from breaking.'
            : 'The function that adds it all up hasn’t been touched. That’s “closed”. The list is the “open” part.',
    };
  },
};

const BIRDS = {
  sparrow: ['"the other side"', 'Does what Bird promised. crossRiver() doesn’t need to know which bird it got.'],
  penguin: ['Error: I swim', 'It refuses. Every piece of code that takes a Bird now needs to ask “but are you a penguin?”'],
  toy: ['Error: wind me up first', 'It demands more than Bird did. The caller had no idea there was a key.'],
  shy: ['undefined', 'It does nothing and says nothing. This is the worst one, because you find out much later, from a customer.'],
};

export const liskov = {
  heading: 'Send a bird across the river',
  start: { bird: 'sparrow' },
  controls: [
    {
      label: 'Which bird?',
      key: 'bird',
      options: [['sparrow', 'Sparrow'], ['penguin', 'Penguin'], ['toy', 'Wind-up duck'], ['shy', 'Ostrich, keeping quiet']],
    },
  ],
  show: ({ bird }) => ({ code: ['> crossRiver(bird)', BIRDS[bird][0]], note: BIRDS[bird][1] }),
};

export const interfaceSegregation = {
  heading: 'Ask for only what you need',
  start: { print: true, scan: false, fax: false },
  controls: [
    { label: 'What does your code do?', toggles: [['print', 'Print'], ['scan', 'Scan'], ['fax', 'Fax']] },
  ],
  show: (state) => {
    const needs = [['print', 'Printer'], ['scan', 'Scanner'], ['fax', 'Fax']].filter(([id]) => state[id]);
    const type = needs.map(([, name]) => name).join(' & ');
    return {
      code: needs.length
        ? [
            `function run(machine: ${type})`,
            `A fake for your tests needs ${needs.length} method${needs.length > 1 ? 's' : ''}`,
          ]
        : ['function run()'],
      note: [
        'You need nothing at all. The best dependency there is.',
        'With one big OfficeMachine, your fake would need all three methods, and two would say “not implemented”.',
        'You can combine small interfaces when you need more. You can’t take pieces out of a big one.',
        state.fax && 'You need everything, so the big interface would have been fine. Also: a fax? Is everything all right?',
      ][needs.length],
    };
  },
};

const NOTIFIERS = {
  EmailNotifier: ['Email sent to Ada', 'It works, and OrderService has no idea that email exists.'],
  SmsNotifier: ['Text sent to Ada', 'A new way of sending, and OrderService didn’t change by a single letter.'],
  FakeNotifier: ['Remembered: Ada', 'No network, no waiting, and no real customer gets “test test 123” at midnight.'],
};

export const dependencyInversion = {
  heading: 'Plug something in',
  start: { notifier: 'EmailNotifier' },
  controls: [
    {
      label: 'How should Ada hear about her order?',
      key: 'notifier',
      options: [['EmailNotifier', 'Email'], ['SmsNotifier', 'Text message'], ['FakeNotifier', 'A fake, for tests']],
    },
  ],
  show: ({ notifier }) => ({
    code: [`> new OrderService(new ${notifier}()).place('Ada')`, NOTIFIERS[notifier][0]],
    note: NOTIFIERS[notifier][1],
  }),
};
