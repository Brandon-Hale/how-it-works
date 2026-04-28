import type { ReactNode } from 'react';
import s from './ArticleHero.module.css';

export type HeroStat = { value: string; label: string };

export type ArticleHeroProps = {
  /** Top eyebrow line (issue number, kicker, etc.) */
  eyebrow: string;
  /** Title HTML. Supports `<em>` and `<span class="blue">`. */
  title: string;
  /** Subtitle paragraph HTML. Supports `<em>`. */
  deck: string;
  /** Optional row of three stats below the deck. */
  byline?: HeroStat[];
  /** Right-column visual / animation. */
  animation?: ReactNode;
  /** Top-right floating badge text (HTML, supports `<b>`). */
  badge?: string;
  /** Switch the accent color of em / dividers. Default gold. */
  accent?: 'gold' | 'blue';
  /** Optional extra block in the left column (e.g. a TOC on sketch pages). */
  children?: ReactNode;
};

export default function ArticleHero({
  eyebrow,
  title,
  deck,
  byline,
  animation,
  badge,
  accent = 'gold',
  children,
}: ArticleHeroProps) {
  const isBlue = accent === 'blue';
  const accentClass = isBlue ? s.accentBlue : '';

  return (
    <section className={s.hero}>
      <div className={s.left}>
        <div className={`${s.eyebrow} ${accentClass}`}>{eyebrow}</div>
        <h1
          className={`${s.h1} ${accentClass}`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <p
          className={`${s.deck} ${accentClass}`}
          dangerouslySetInnerHTML={{ __html: deck }}
        />
        {byline && byline.length > 0 && (
          <div className={s.byline}>
            {byline.map((b) => (
              <div key={b.label}>
                <strong>{b.value}</strong>
                {b.label}
              </div>
            ))}
          </div>
        )}
        {children && <div className={s.extra}>{children}</div>}
      </div>

      <div className={`${s.right} ${accentClass}`}>
        {badge && (
          <div
            className={`${s.badge} ${accentClass}`}
            dangerouslySetInnerHTML={{ __html: badge }}
          />
        )}
        {animation}
      </div>
    </section>
  );
}
