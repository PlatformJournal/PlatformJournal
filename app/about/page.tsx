import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';
import { authors, authorPath } from '@/content/taxonomy';

const description = `${SITE_NAME} is an independent computer science publication: deep, research-grade explainers on AI, programming, the web, security, data and systems.`;

export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function AboutPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', name: `About ${SITE_NAME}`, description, url: absoluteUrl('/about/') },
    breadcrumbs([['Home', '/'], ['About', '/about/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></div>
    <header className="article-header"><span className="tag">A note from the editors</span><h1>About {SITE_NAME}</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>Most technology writing stops at the surface: a headline, a hot take, a list. We go the other way. Every article on PlatformJournal starts from first principles, works through the mechanisms, checks the numbers, and shows where the simple story breaks down.</p>
      <h2 className="article-h2">What we publish</h2>
      <p>Artificial intelligence, programming, web development, cybersecurity, data and databases, and systems engineering. Long-form explainers you can learn from, reference later, and argue with — each ending with free hands-on tools from <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com</a> so you can try the ideas yourself.</p>
      <h2 className="article-h2">How we work</h2>
      <p>We read the papers, the RFCs and the source code. We distinguish established fact from informed speculation, correct errors openly, and never publish thin content to fill a schedule. Our long-term goal is a library of one thousand deep articles — a reference shelf for curious engineers and students everywhere.</p>
      <h2 className="article-h2">Our writers</h2>
      <ul>{authors.map((author) => <li key={author.slug}><Link className="article-link" href={authorPath(author.name)}>{author.name}</Link></li>)}</ul>
    </div></div>
  </div></main>;
}
