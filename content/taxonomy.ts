import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'How modern AI systems really work — language models, transformers, embeddings and retrieval, explained from first principles.' },
  { name: 'Programming', slug: 'programming', description: 'Programming languages, algorithms, data structures and the craft of writing software that stays correct as it grows.' },
  { name: 'Web Development', slug: 'web-development', description: 'Browsers, HTTP, DNS, rendering and performance — how the web actually works under the hood.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Cryptography, authentication and practical security engineering, without the hype.' },
  { name: 'Data & Databases', slug: 'data-and-databases', description: 'Databases, indexing, query planning and data systems that stay fast at scale.' },
  { name: 'Systems & DevOps', slug: 'systems-and-devops', description: 'Operating systems, containers, caching, networking and running reliable infrastructure.' },
];

export const authors = [
  { name: 'Alex Morgan', slug: 'alex-morgan', initials: 'AM', role: 'AI & Machine Learning Editor', bio: 'Alex writes about how modern AI systems are built, trained and evaluated, with a focus on turning research papers into clear mental models.' },
  { name: 'Maya Chen', slug: 'maya-chen', initials: 'MC', role: 'Systems & Databases Editor', bio: 'Maya covers databases, distributed systems and performance engineering — the unglamorous machinery that keeps software fast and correct.' },
  { name: 'Jon Bell', slug: 'jon-bell', initials: 'JB', role: 'Web Platform Editor', bio: 'Jon explains browsers, protocols and web performance, and builds the tools he writes about.' },
  { name: 'Sara Kim', slug: 'sara-kim', initials: 'SK', role: 'Security & Programming Editor', bio: 'Sara writes on cryptography, authentication and programming fundamentals, with an eye for the details that break real systems.' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
