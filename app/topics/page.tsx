import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';

export const metadata = pageMetadata({ title: 'Topics', description: 'Browse PlatformJournal by topic: artificial intelligence, programming, web development, cybersecurity, data and systems.', path: '/topics/' });

export default function TopicsPage() {
  return <main className="article-page"><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Topics</span></div>
    <header className="article-header"><span className="tag">Explore</span><h1>Topics</h1><p>Computer science and technology, organised by the questions readers actually ask.</p></header>
    <div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div>
    {topics.map((topic) => <section key={topic.slug} style={{marginTop:36}}><h2 className="article-h2"><Link href={topicPath(topic.name)}>{topic.name}</Link></h2><p style={{color:'var(--muted)',lineHeight:1.8}}>{topic.description}</p></section>)}
  </div></main>;
}
