import Link from 'next/link';
import { BASE_PATH } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">P</span> PlatformJournal.</Link><p>Deep, research-grade explainers on computer science and technology — AI, programming, the web, security, data and systems. Written for curious readers everywhere.</p><div className="socials"><a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon Free Tools ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/topics/">Topics</Link><Link href="/authors/">Authors</Link><Link href="/about/">About us</Link></div>
    <div><h4>Topics</h4>{topics.map((topic) => <Link key={topic.slug} href={topicPath(topic.name)}>{topic.name}</Link>)}</div>
    <div><h4>The details</h4><Link href="/contact/">Contact</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a><a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com ↗</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} PlatformJournal. All rights reserved.</span><span>Computer science, explained deeply.</span></div></div></footer>;
}
