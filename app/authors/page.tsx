import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
import { authors, authorPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';

export const metadata = pageMetadata({ title: 'Authors', description: 'Meet the editors and writers behind PlatformJournal.', path: '/authors/' });

export default function AuthorsPage() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Authors</span></div>
    <header className="article-header"><span className="tag">The team</span><h1>Authors</h1><p>Editors who build, measure and explain — in that order.</p></header>
    <div className="article-layout"><span/><div className="article-content">
      {authors.map((author) => <div key={author.slug} className="author-box"><span className="mini">{author.initials}</span><div><strong><Link className="article-link" href={authorPath(author.name)}>{author.name}</Link></strong><p>{author.role} · {posts.filter((post) => post.author === author.name).length} articles</p><p>{author.bio}</p></div></div>)}
    </div></div>
  </div></main>;
}
