import Link from 'next/link';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata({ title: 'Disclaimer', description: 'Important notes on the educational nature of PlatformJournal content.', path: '/disclaimer/' });

export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Disclaimer</span></div>
    <header className="article-header"><span className="tag">PlatformJournal</span><h1>Disclaimer</h1><p>Important notes on the educational nature of PlatformJournal content.</p></header>
    <div className="article-layout"><span/><div className="article-content">

      <p>Last updated: 27 December 2026.</p>
      <h2 className="article-h2">Educational content</h2>
      <p>Everything on PlatformJournal is published for education and general information about computer science and technology. It is not professional advice for your specific system, business or security posture.</p>
      <h2 className="article-h2">Security topics</h2>
      <p>Articles about cryptography, authentication and security describe how systems work and how to build them correctly. They are not instructions for attacking systems you do not own or have permission to test.</p>
      <h2 className="article-h2">No warranties</h2>
      <p>Code samples are illustrative. Test them in your own environment before production use. We accept no liability for losses arising from reliance on this content.</p>
      <h2 className="article-h2">Affiliations</h2>
      <p>PlatformJournal is published alongside the free tools at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com</a>, and articles link to relevant tools there. Product and company names mentioned in articles belong to their respective owners.</p>

    </div></div>
  </div></main>;
}
