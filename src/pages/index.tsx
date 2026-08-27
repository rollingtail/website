import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import type {ReactNode} from 'react';

export default function Home(): ReactNode {
  return (
    <Layout title="Redirecting" description="RollingTail documentation">
      <Head>
        <meta httpEquiv="refresh" content="0;url=/docs/" />
        <link rel="canonical" href="/docs/" />
      </Head>
      <main>
        <p>
          Redirecting to the <a href="/docs/">RollingTail documentation</a>...
        </p>
      </main>
    </Layout>
  );
}
