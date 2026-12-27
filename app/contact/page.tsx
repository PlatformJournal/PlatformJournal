import Link from 'next/link';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata({ title: 'Contact', description: 'How to reach the PlatformJournal editors with corrections, questions and topic suggestions.', path: '/contact/' });

export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
    <header className="article-header"><span className="tag">PlatformJournal</span><h1>Contact</h1><p>How to reach the PlatformJournal editors with corrections, questions and topic suggestions.</p></header>
    <div className="article-layout"><span/><div className="article-content">

      <h2 className="article-h2">Corrections and questions</h2>
      <p>Spotted an error in an article, or have a question about something we published? Reader corrections make this publication better, and we read every message.</p>
      <p>To protect our editors from spam, we do not publish email addresses or phone numbers on this site. Feedback can be sent through the tools site that publishes us:</p>
      <p><a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com ↗</a></p>
      <h2 className="article-h2">Topic suggestions</h2>
      <p>We publish deep explainers on computer science and technology: artificial intelligence, programming, the web platform, cybersecurity, databases and systems. If there is a topic you want explained from first principles, tell us through the link above.</p>
      <h2 className="article-h2">Republishing</h2>
      <p>For permission to republish or translate an article, please reach us the same way, with the article title and where you would like to publish it.</p>

    </div></div>
  </div></main>;
}
