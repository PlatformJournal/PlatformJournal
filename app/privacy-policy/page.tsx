import Link from 'next/link';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata({ title: 'Privacy Policy', description: 'How PlatformJournal handles your data: what we collect, what we never collect, and your choices.', path: '/privacy-policy/' });

export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy Policy</span></div>
    <header className="article-header"><span className="tag">PlatformJournal</span><h1>Privacy Policy</h1><p>How PlatformJournal handles your data: what we collect, what we never collect, and your choices.</p></header>
    <div className="article-layout"><span/><div className="article-content">

      <p>Last updated: 27 December 2026.</p>
      <h2 className="article-h2">What this site is</h2>
      <p>PlatformJournal is a static publication about computer science and technology. Articles are served as plain files; there are no user accounts, no comment system and no checkout on this site.</p>
      <h2 className="article-h2">Data we collect</h2>
      <p>We do not ask for your name, email address or any personal information to read articles. Your browser may store small preferences locally on your own device — for example your light/dark theme choice and bookmarked articles. That data never leaves your device and you can clear it at any time in your browser settings.</p>
      <h2 className="article-h2">Cookies and analytics</h2>
      <p>This site does not set advertising cookies. If privacy-respecting, aggregate analytics are enabled in the future, this page will be updated before they go live, and no data will be sold or shared for advertising.</p>
      <h2 className="article-h2">External links</h2>
      <p>Articles link to external resources, including the free tools at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com</a>. Those sites have their own privacy policies; we encourage you to read them.</p>
      <h2 className="article-h2">Children</h2>
      <p>This publication is written for a general adult audience and is not directed at children under 13.</p>
      <h2 className="article-h2">Changes</h2>
      <p>If this policy changes, the updated version will be published on this page with a new date.</p>

    </div></div>
  </div></main>;
}
