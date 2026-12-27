import Link from 'next/link';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata({ title: 'Terms of Use', description: 'The terms that govern reading and reusing content from PlatformJournal.', path: '/terms/' });

export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Terms of Use</span></div>
    <header className="article-header"><span className="tag">PlatformJournal</span><h1>Terms of Use</h1><p>The terms that govern reading and reusing content from PlatformJournal.</p></header>
    <div className="article-layout"><span/><div className="article-content">

      <p>Last updated: 27 December 2026.</p>
      <h2 className="article-h2">Using this site</h2>
      <p>PlatformJournal publishes educational articles about computer science and technology for readers worldwide. By reading the site you agree to these terms.</p>
      <h2 className="article-h2">Content and copyright</h2>
      <p>Articles, illustrations and site design are copyrighted by PlatformJournal unless stated otherwise. You may quote short excerpts with clear attribution and a link back to the original article. Republishing full articles, or using them to train commercial datasets, requires prior written permission.</p>
      <h2 className="article-h2">Accuracy</h2>
      <p>We work hard to keep technical content accurate and current, and we correct errors when we find them. Technology changes quickly, however, and articles are provided “as is” for education. Always verify critical details against primary documentation before relying on them in production systems.</p>
      <h2 className="article-h2">External tools and links</h2>
      <p>Links to <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com</a> and other sites are provided for convenience. We are not responsible for the content or availability of external sites.</p>
      <h2 className="article-h2">Acceptable use</h2>
      <p>Do not attempt to disrupt the site, scrape it in ways that degrade service for others, or misrepresent our content as your own.</p>

    </div></div>
  </div></main>;
}
