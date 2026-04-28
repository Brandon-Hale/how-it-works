import Link from 'next/link';
import type { Article } from '@/lib/articles';
import { articleHref } from '@/lib/articles';
import styles from './ArticleCard.module.css';

const STATUS_LABEL: Record<Article['status'], string> = {
  live: '● Live',
  sketch: '○ Sketch',
  drafting: '○ Drafting',
};

export default function ArticleCard({ article }: { article: Article }) {
  const isLive = article.status === 'live';
  const className = [
    styles.card,
    article.feature ? styles.lg : '',
    !isLive ? styles.soon : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Link href={articleHref(article)} className={className} aria-disabled={!isLive}>
      {article.feature && (
        <div className={styles.featureArt} aria-hidden="true">
          <svg viewBox="0 0 400 400" className={styles.lockring}>
            <defs>
              <radialGradient id={`rg-${article.slug}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e8b04a" stopOpacity=".7" />
                <stop offset="100%" stopColor="#e8b04a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(232,176,74,.35)" strokeWidth=".5" strokeDasharray="2 6" />
            <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(232,176,74,.5)" strokeWidth=".75" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="rgba(232,176,74,.7)" strokeWidth="1" />
            <circle cx="200" cy="200" r="60" fill={`url(#rg-${article.slug})`} />
            <g stroke="rgba(243,238,228,.85)" strokeWidth="1.5" fill="none" strokeLinecap="round">
              <path d="M180 200 v20 a20 20 0 0 0 40 0 v-20" />
              <rect x="172" y="200" width="56" height="42" rx="4" fill="rgba(14,16,20,.6)" />
              <circle cx="200" cy="220" r="3" fill="rgba(243,238,228,.85)" />
              <line x1="200" y1="223" x2="200" y2="232" />
            </g>
          </svg>
        </div>
      )}
      <div className={styles.num}>
        <span>№ {article.number}</span>
        <span className={isLive ? styles.status : `${styles.status} ${styles.statusSoon}`}>
          {STATUS_LABEL[article.status]}
        </span>
      </div>
      <div className={styles.topic} dangerouslySetInnerHTML={{ __html: article.title }} />
      <div className={styles.blurb}>{article.blurb}</div>
      <div className={styles.tags}>
        {article.tags.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>
      <div className={styles.arrow} aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </div>
    </Link>
  );
}
