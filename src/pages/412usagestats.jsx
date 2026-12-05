import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './412usagestats.module.css';

export default function UsageStatsStatement() {
  const pdfUrl = useBaseUrl('/files/usage-stats-statement-tutpro.pdf');

  return (
    <Layout
      title="Usage Statistics Statement"
      description="TutPro usage statistics statement."
    >
      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>TUTPRO DOCUMENT</p>
          <h1>Usage statistics statement</h1>
          <p className={styles.description}>View or download the TutPro usage statistics statement below.</p>
          <a className={styles.download} href={pdfUrl} download>
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </header>
        <div className={styles.viewer}>
          <iframe
            className={styles.pdf}
            src={pdfUrl}
            title="TutPro usage statistics statement PDF"
          />
        </div>
      </main>
    </Layout>
  );
}
