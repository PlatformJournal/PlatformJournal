import HowLLMsWork from './posts/how-large-language-models-work.mdx';
import TransformersAttention from './posts/transformers-and-attention-explained.mdx';
import VectorDatabasesRag from './posts/vector-databases-and-rag.mdx';
import PasswordHashing from './posts/password-hashing-bcrypt-argon2.mdx';
import HowHttpsTlsWork from './posts/how-https-and-tls-work.mdx';
import SqlIndexes from './posts/sql-indexes-and-query-plans.mdx';
import CachingStrategies from './posts/caching-strategies-for-web-apps.mdx';
import HowDnsWorks from './posts/how-dns-works.mdx';
import GitInternals from './posts/git-internals-objects-and-branches.mdx';
import BigOInPractice from './posts/big-o-notation-in-practice.mdx';
import HowBrowsersRender from './posts/how-browsers-render-pages.mdx';
import ContainersVsVms from './posts/containers-vs-virtual-machines.mdx';

export type Category =
  | 'Artificial Intelligence'
  | 'Programming'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Data & Databases'
  | 'Systems & DevOps';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

// Roadmap: this library grows toward 1,000 deep articles. Add new posts here
// with a local cover image in public/images/ and five verified tool links at
// the end of the MDX (see components/ToolLinks.tsx).
export const posts: Post[] = [
  {
    slug: 'how-large-language-models-work',
    tags: ['AI', 'LLMs', 'Machine Learning', 'Transformers'],
    title: 'How Large Language Models Actually Work',
    description: 'Tokens, transformers, training, and hallucination explained: how next-token prediction at scale produces chatbots that reason, code, and sometimes confidently invent facts.',
    category: 'Artificial Intelligence', date: '2026-12-27', readTime: 11, author: 'Alex Morgan',
    authorInitials: 'AM', image: '/images/how-large-language-models-work.jpg', featured: true, popular: 100, Content: HowLLMsWork,
  },
  {
    slug: 'transformers-and-attention-explained',
    tags: ['AI', 'Transformers', 'Deep Learning', 'Attention'],
    title: 'Transformers and Attention, Explained from First Principles',
    description: 'Queries, keys, values, multi-head attention, causal masking, and RoPE — a ground-up explanation of the architecture behind modern AI, with a worked example and code.',
    category: 'Artificial Intelligence', date: '2026-12-26', readTime: 11, author: 'Alex Morgan',
    authorInitials: 'AM', image: '/images/transformers-and-attention-explained.jpg', popular: 96, Content: TransformersAttention,
  },
  {
    slug: 'vector-databases-and-rag',
    tags: ['AI', 'RAG', 'Vector Databases', 'Search'],
    title: 'Vector Databases and RAG: A Practical Guide',
    description: 'Embeddings, HNSW indexes, chunking, hybrid search, and reranking: how to build retrieval-augmented generation that answers from your own documents — and how to evaluate it.',
    category: 'Artificial Intelligence', date: '2026-12-25', readTime: 10, author: 'Alex Morgan',
    authorInitials: 'AM', image: '/images/vector-databases-and-rag.jpg', popular: 93, Content: VectorDatabasesRag,
  },
  {
    slug: 'password-hashing-bcrypt-argon2',
    tags: ['Security', 'Passwords', 'Cryptography', 'Authentication'],
    title: 'Password Hashing Done Right: bcrypt, scrypt and Argon2',
    description: 'Why fast hashes fail for passwords, how salts and memory hardness work, and how bcrypt, scrypt, and Argon2id compare — with concrete parameters and implementation guidance.',
    category: 'Cybersecurity', date: '2026-12-24', readTime: 9, author: 'Sara Kim',
    authorInitials: 'SK', image: '/images/password-hashing-bcrypt-argon2.jpg', popular: 91, Content: PasswordHashing,
  },
  {
    slug: 'how-https-and-tls-work',
    tags: ['HTTPS', 'TLS', 'Security', 'Web', 'Encryption'],
    title: 'How HTTPS and TLS Actually Work',
    description: 'What the padlock really does: certificates, the TLS 1.3 handshake, forward secrecy, and where HTTPS can still fail — explained step by step.',
    category: 'Cybersecurity', date: '2026-12-23', readTime: 12, author: 'Sara Kim',
    authorInitials: 'SK', image: '/images/how-https-and-tls-work.jpg', popular: 95, Content: HowHttpsTlsWork,
  },
  {
    slug: 'sql-indexes-and-query-plans',
    tags: ['SQL', 'Databases', 'PostgreSQL', 'Performance', 'Indexes'],
    title: 'SQL Indexes and Query Plans: Why Queries Are Slow',
    description: 'Why a fast query turns slow as data grows, how B-tree indexes and the query planner work, and how to read EXPLAIN plans to fix real bottlenecks.',
    category: 'Data & Databases', date: '2026-12-22', readTime: 13, author: 'Maya Chen',
    authorInitials: 'MC', image: '/images/sql-indexes-and-query-plans.jpg', popular: 90, Content: SqlIndexes,
  },
  {
    slug: 'caching-strategies-for-web-apps',
    tags: ['Caching', 'Web Performance', 'CDN', 'Redis', 'HTTP'],
    title: 'Caching Strategies for Web Applications',
    description: 'From browser and CDN caches to Redis patterns and invalidation: a practical map of caching layers, HTTP headers, stampedes, and what never to cache.',
    category: 'Systems & DevOps', date: '2026-12-21', readTime: 12, author: 'Maya Chen',
    authorInitials: 'MC', image: '/images/caching-strategies-for-web-apps.jpg', popular: 88, Content: CachingStrategies,
  },
  {
    slug: 'how-dns-works',
    tags: ['DNS', 'Networking', 'Internet', 'Domains', 'Security'],
    title: 'How DNS Works: From Domain Name to IP Address',
    description: 'Follow a DNS lookup from browser to root, TLD, and authoritative servers — record types, TTLs, caching, DNSSEC, and encrypted DNS explained.',
    category: 'Web Development', date: '2026-12-20', readTime: 11, author: 'Jon Bell',
    authorInitials: 'JB', image: '/images/how-dns-works.jpg', popular: 89, Content: HowDnsWorks,
  },
  {
    slug: 'git-internals-objects-and-branches',
    tags: ['Git', 'Version Control', 'Developer Tools', 'Software Engineering'],
    title: 'Git Internals: Objects, References and Branches',
    description: 'Git is a content-addressable database of blobs, trees, commits and tags, labelled by movable references. Learn how branches, HEAD, the index, merges and reflogs really work.',
    category: 'Programming', date: '2026-12-19', readTime: 13, author: 'Sara Kim',
    authorInitials: 'SK', image: '/images/git-internals-objects-and-branches.jpg', popular: 87, Content: GitInternals,
  },
  {
    slug: 'big-o-notation-in-practice',
    tags: ['Algorithms', 'Big-O', 'Performance', 'Computer Science'],
    title: 'Big-O Notation in Practice: Beyond the Interview',
    description: 'Big-O is not just for interviews. Learn how growth rates, hidden costs, hash indexes, memory limits and constant factors decide whether production code survives scale.',
    category: 'Programming', date: '2026-12-18', readTime: 11, author: 'Sara Kim',
    authorInitials: 'SK', image: '/images/big-o-notation-in-practice.jpg', popular: 85, Content: BigOInPractice,
  },
  {
    slug: 'how-browsers-render-pages',
    tags: ['Web Performance', 'Browsers', 'CSS', 'JavaScript', 'Frontend'],
    title: 'How Browsers Render Pages: From HTML to Pixels',
    description: 'From HTML bytes to GPU-composited pixels: DOM and CSSOM parsing, style, layout, paint and compositing, plus the practical performance lessons at every stage.',
    category: 'Web Development', date: '2026-12-17', readTime: 11, author: 'Jon Bell',
    authorInitials: 'JB', image: '/images/how-browsers-render-pages.jpg', popular: 92, Content: HowBrowsersRender,
  },
  {
    slug: 'containers-vs-virtual-machines',
    tags: ['Containers', 'Docker', 'Virtual Machines', 'DevOps', 'Cloud'],
    title: 'Containers vs Virtual Machines: A Deep Comparison',
    description: 'Containers share a kernel; virtual machines virtualise hardware. A deep comparison of isolation, performance, density, portability and operations, and when to layer both.',
    category: 'Systems & DevOps', date: '2026-12-16', readTime: 10, author: 'Maya Chen',
    authorInitials: 'MC', image: '/images/containers-vs-virtual-machines.jpg', popular: 86, Content: ContainersVsVms,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
