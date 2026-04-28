import s from './ArticleTLDR.module.css';

export type TLDRPoint = {
  /** Plain text or HTML (supports `<em>`). */
  text: string;
};

export type ArticleTLDRProps = {
  label?: string;
  /** Heading HTML. Supports `<em>`. */
  heading: string;
  points: TLDRPoint[];
  /** Optional small footer line below the list. */
  foot?: string;
};

export default function ArticleTLDR({
  label = 'TL;DR · the whole story',
  heading,
  points,
  foot,
}: ArticleTLDRProps) {
  return (
    <section className={s.tldr}>
      <div className={s.inner}>
        <div className={s.label}>{label}</div>
        <h2 className={s.heading} dangerouslySetInnerHTML={{ __html: heading }} />
        <ol className={s.list}>
          {points.map((p, i) => (
            <li key={i}>
              <p dangerouslySetInnerHTML={{ __html: p.text }} />
            </li>
          ))}
        </ol>
        {foot && <div className={s.foot}>{foot}</div>}
      </div>
    </section>
  );
}
