export type ArticleStatus = 'live' | 'sketch' | 'drafting';

export type CategorySlug = 'internet' | 'ai' | 'coding';

export type Category = {
  slug: CategorySlug;
  label: string;
  description?: string;
};

export type Article = {
  slug: string;
  category: CategorySlug;
  number: string;
  title: string;
  blurb: string;
  tags: string[];
  status: ArticleStatus;
  feature?: boolean;
};

export const categories: Category[] = [
  {
    slug: 'internet',
    label: 'Internet',
    description: 'How the web actually moves bytes around.',
  },
  {
    slug: 'ai',
    label: 'AI & ML',
    description: 'The math under the magic.',
  },
  {
    slug: 'coding',
    label: 'Coding',
    description: 'The mechanics of code.',
  },
];

export const articles: Article[] = [
  {
    slug: 'https-handshake',
    category: 'internet',
    number: '01',
    title: 'The HTTPS <em>handshake</em>',
    blurb:
      'Before your browser sends a single byte of this page, it whispers a quick, cryptographic introduction to the server. Three round trips. A coin toss. A padlock. Here’s exactly what’s happening.',
    tags: ['Cryptography', 'Networking', '~9 min', '14 scenes'],
    status: 'live',
    feature: true,
  },
  {
    slug: 'public-key',
    category: 'internet',
    number: '02',
    title: '<em>Public-key</em> cryptography',
    blurb:
      'Two keys. One you hand out. One you guard with your life. Why this seemingly absurd setup is the entire reason the internet works.',
    tags: ['Crypto', 'Coming soon'],
    status: 'sketch',
  },
  {
    slug: 'neural-networks',
    category: 'ai',
    number: '03',
    title: 'A <em>neural</em> network learns',
    blurb:
      'Watch one number become a thousand, become a guess, become a regret, become a slightly better guess.',
    tags: ['ML', 'Coming soon'],
    status: 'sketch',
  },
];

export const articleHref = (a: Article) => `/${a.category}/${a.slug}`;

export const articlesByCategory = (slug: CategorySlug) =>
  articles.filter((a) => a.category === slug);

export const featuredArticles = () => articles.filter((a) => a.feature);
