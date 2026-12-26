import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Filament from '@site/src/components/Filament';
import ElementTable from '@site/src/components/ElementTable';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import HomepageIntroduction from '@site/src/components/HomepageIntroduction';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Level up your programming skills: a quest to become a senior software engineer."
    >
      <Filament />
      <main>
        <ElementTable />
        <HomepageFeatures />
        <HomepageIntroduction />
      </main>
    </Layout>
  );
}
