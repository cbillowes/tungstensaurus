// Questions that apply to nearly every language. The answers say what to look for in yours.
export const CARDS = [
  {
    topic: 'Values and references',
    question: 'You put a list in a second variable and add an item to it. Has the first one changed?',
    answer: 'In many languages, yes: both names point to the same list. In others you get a copy, or a list that can’t change at all.',
    next: 'Find out what gets copied and what gets shared, then try it with a list inside a list.',
  },
  {
    topic: 'Equality',
    question: 'Two objects hold exactly the same data. Are they equal?',
    answer: 'It depends whether your language compares what’s inside them or whether they’re the same object. Many offer both, and make them look alike to keep you humble.',
    next: 'Learn each way to compare two things, and what a set or map uses to spot duplicates.',
  },
  {
    topic: 'Errors',
    question: 'Something fails three functions deep. How does the caller find out?',
    answer: 'Through an exception that travels up, or an error value that each function hands back. Either way, someone has to deal with it, and an empty catch block doesn’t count.',
    next: 'Trace one failure through your own code, from where it starts to what the user sees.',
  },
  {
    topic: 'Cleaning up',
    question: 'You open a file and the next line crashes. Who closes the file?',
    answer: 'Nobody, unless you arranged it. Garbage collection looks after memory, but don’t rely on it for files, locks and connections.',
    next: 'Look up how your language guarantees clean-up: with, using, defer, try-with-resources or similar.',
  },
  {
    topic: 'Concurrency',
    question: 'Two tasks each read a counter, add one and save it. The counter goes up by one, not two. Why?',
    answer: 'Both read the old value before either saved. That’s a race condition, and it will wait for your demo to show itself. Async code can do it too, even on one thread.',
    next: 'Find out how your language runs things at the same time, and how it protects what they share.',
  },
  {
    topic: 'Collections',
    question: 'You check whether a list contains something, inside a loop over another list. When does that hurt?',
    answer: 'When both lists grow: 10,000 items in each can mean 100 million comparisons. A set usually makes each check close to instant.',
    next: 'Learn what your standard collections are good at, and what each one is slow at.',
  },
  {
    topic: 'Performance',
    question: 'A page takes four seconds to load. What do you do first?',
    answer: 'Measure it. The slow part is rarely where you’d guess, and it’s often a query or a network call rather than your lovely code.',
    next: 'Run a profiler on something you’ve written. Bring a snack and an open mind.',
  },
  {
    topic: 'Dependencies',
    question: 'It works on your machine but not on your teammate’s, with the same code. What might differ?',
    answer: 'Package versions, the language version, environment settings or the operating system. A lock file fixes the first one, if everybody commits it.',
    next: 'Find out how your package manager chooses versions, and set up a project from scratch.',
  },
];
