import Heading from '@theme/Heading';
import { withCampaign } from '@site/src/lib/campaign';
import styles from './styles.module.css';

const PROPERTIES = [
  ['Symbol', 'W, for wolfram'],
  ['Atomic number', '74'],
  ['Atomic weight', '183.84'],
  ['Density', '19.25 g/cm³'],
  ['Melting point', '3,422 °C'],
];

const QUESTIONS = [
  {
    question: 'Am I a Senior Software Engineer?',
    answer: (
      <>
        <p>
          CoPilot being an 🍑 says that "if you are asking yourself this
          question, the answer is probably no. If you are not sure, you are not
          senior." I suppose it could be true to a degree, perhaps. Or{' '}
          <a href={withCampaign('https://curiousprogrammer.dev/blog/the-impostor-within/', 'homepage')}>
            maybe not
          </a>{' '}
          entirely. What are your thoughts?
        </p>
        <p>
          Seniority is earned through experience and knowledge, not
          self-designated. It involves continuous growth, learning, mentoring
          others, making decisions, and taking responsibility, transcending
          repetitive experience.
        </p>
      </>
    ),
  },
  {
    question: 'What is a Senior Software Engineer?',
    answer: (
      <>
        <p>
          Someone who is highly experienced in software development and is
          crucial for designing and maintaining complex solutions. Beyond
          technical duties, they often lead, mentor, and contribute to project
          success through architectural decisions.
        </p>
        <p>
          They are often involved in the hiring process and are responsible for
          the technical growth of the team. They are expected to be able to work
          independently, make decisions, and take responsibility for their work.
        </p>
      </>
    ),
  },
  {
    question: 'How do I become a senior?',
    answer: (
      <>
        <p>
          Becoming an adept senior software engineer requires dedicated practice
          and a substantial time investment. While there are no shortcuts,
          consistent effort can expedite the learning process and foster growth.
        </p>
        <p>
          Tungstensaurus provides valuable resources for those aspiring to excel
          in their journey toward becoming outstanding senior software
          engineers. It is my resource for my personal quest to fully
          understanding what it means to be a senior software engineer.
        </p>
      </>
    ),
  },
];

export default function HomepageIntroduction() {
  return (
    <>
      <section className={styles.name}>
        <div>
          <Heading as="h2">Why Tungstensaurus?</Heading>
          <p>
            What a strange name you may say. Well, Tungsten is a chemical element
            with the symbol "W" and atomic number 74. It is a dense, hard, and
            steel-gray metal known for its high melting point.
          </p>
          <p>
            Tungsten is commonly used in the production of various alloys,
            including those used in the manufacture of lightbulb filaments,
            electrical contacts, and <strong>high-speed cutting tools</strong>{' '}
            which I have used as my inspiration for the name of this project.
          </p>
          <p>
            I want to share <strong>high-speed cutting-edge tools</strong> that
            you can use to <strong>cut through the noise</strong> and{' '}
            <strong>extract the information you need</strong> to become a Senior
            Software Engineer. It's a quest and thirst for knowledge and growth
            in my field.
          </p>
        </div>
        <div className={styles.sample}>
          <img
            src={require('@site/static/img/logo.png').default}
            alt=""
            width="150"
            height="150"
            loading="lazy"
          />
          <dl>
            {PROPERTIES.map(([property, value]) => (
              <div key={property}>
                <dt>{property}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className={styles.questions}>
        {QUESTIONS.map(({ question, answer }, i) => (
          <details key={question} name="senior" open={i === 0}>
            <summary>
              <Heading as="h2">{question}</Heading>
            </summary>
            <div className={styles.answer}>{answer}</div>
          </details>
        ))}
      </section>
    </>
  );
}
