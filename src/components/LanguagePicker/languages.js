export const LANGUAGES = {
  typescript: {
    name: 'TypeScript',
    about: 'JavaScript with a seatbelt. It catches mistakes while you type, and covers both the browser and the server.',
    catch: 'Setting up a project can take longer than writing it.',
    learn: 'https://www.typescriptlang.org/docs/',
  },
  python: {
    name: 'Python',
    about: 'Readable, forgiving and good at nearly everything, especially data, AI and automation.',
    catch: 'It’s slow on its own, and installing things is a personality test.',
    learn: 'https://docs.python.org/3/tutorial/',
  },
  javascript: {
    name: 'JavaScript',
    about: 'The language every browser speaks. Learn the basics even if you plan to write TypeScript.',
    catch: '[] + [] is an empty string. Nobody will apologise for this.',
    learn: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
  },
  java: {
    name: 'Java',
    about: 'Runs a great many of the world’s banks, airlines and large companies. Stable, fast and well supported.',
    catch: 'Somewhere, there’s an AbstractSingletonProxyFactoryBean waiting for you.',
    learn: 'https://dev.java/learn/',
  },
  csharp: {
    name: 'C#',
    about: 'A polished all-rounder for business systems, web services and Unity games.',
    catch: 'Many of the jobs are in Microsoft-flavoured companies. Lovely, if you like the flavour.',
    learn: 'https://learn.microsoft.com/en-us/dotnet/csharp/',
  },
  go: {
    name: 'Go',
    about: 'Small, fast and plain on purpose. A favourite for cloud services and command-line tools.',
    catch: 'You’ll type “if err != nil” until your keyboard learns it.',
    learn: 'https://go.dev/tour/',
  },
  kotlin: {
    name: 'Kotlin',
    about: 'The default choice for Android, and a tidier way to use everything Java has to offer.',
    catch: 'Outside Android, you’ll see more Java adverts than Kotlin ones.',
    learn: 'https://kotlinlang.org/docs/getting-started.html',
  },
  swift: {
    name: 'Swift',
    about: 'The language for iPhone, iPad and Mac apps. Safe, modern and pleasant to read.',
    catch: 'You’ll want a Mac, and possibly a second Mac.',
    learn: 'https://www.swift.org/getting-started/',
  },
  php: {
    name: 'PHP',
    about: 'Quietly runs a huge share of the web, including WordPress. Modern PHP is better than the jokes.',
    catch: 'You’ll hear all of the jokes.',
    learn: 'https://phptherightway.com/',
  },
  ruby: {
    name: 'Ruby',
    about: 'Designed to make programmers happy. With Rails, one person can build a whole product.',
    catch: 'Rails does so much by magic that debugging can feel like a séance.',
    learn: 'https://www.ruby-lang.org/en/documentation/quickstart/',
  },
  rust: {
    name: 'Rust',
    about: 'Speed without the memory bugs. Used for operating systems, browsers and tools that must not fall over.',
    catch: 'The compiler is right, and it will explain why at length.',
    learn: 'https://doc.rust-lang.org/book/',
  },
  cpp: {
    name: 'C++',
    about: 'Close to the machine and very fast. Game engines, robotics and anything counting microseconds.',
    catch: 'It gives you full control, including over your own foot.',
    learn: 'https://www.learncpp.com/',
  },
  clojure: {
    name: 'Clojure',
    about: 'A small, elegant Lisp on the JVM. It changes how you think about data, whatever you write next.',
    catch: 'Few jobs, and a lot of brackets. You stop seeing them, honestly.',
    learn: 'https://www.braveclojure.com/',
  },
  sql: {
    name: 'SQL',
    about: 'How you ask databases questions. Learn it alongside whatever else you choose.',
    catch: 'You can’t build a whole app in it, though somebody has tried.',
    learn: 'https://sqlbolt.com/',
  },
};

export const GOALS = [
  {
    goal: 'Websites and web apps',
    advice: 'Start with TypeScript. You’ll pick up JavaScript on the way, because one is built on the other.',
    languages: ['typescript', 'javascript', 'php', 'ruby'],
  },
  {
    goal: 'Services and APIs',
    advice: 'All of these do the job well, so let the companies you’d like to work for decide.',
    languages: ['java', 'csharp', 'go', 'python', 'typescript'],
  },
  {
    goal: 'Data and AI',
    advice: 'Start with Python. Most of the libraries, courses and examples already did.',
    languages: ['python', 'sql'],
  },
  {
    goal: 'Mobile apps',
    advice: 'Kotlin for Android, Swift for Apple, or TypeScript with React Native to cover both.',
    languages: ['kotlin', 'swift', 'typescript'],
  },
  {
    goal: 'Games',
    advice: 'Choose the engine first. Unity uses C# and Unreal uses C++.',
    languages: ['csharp', 'cpp'],
  },
  {
    goal: 'Systems and devices',
    advice: 'Go is the gentlest start. Rust and C++ take you closer to the hardware.',
    languages: ['go', 'rust', 'cpp'],
  },
  {
    goal: 'A bigger brain',
    advice: 'Already comfortable in one language? Choose the one that feels strangest.',
    languages: ['clojure', 'rust'],
  },
  {
    goal: 'Show me everything',
    advice: 'All 14 of them. Breathe. You only need one.',
    languages: Object.keys(LANGUAGES),
  },
];
