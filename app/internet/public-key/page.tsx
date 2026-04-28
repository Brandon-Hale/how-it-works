import Link from 'next/link';
import ArticleHero from '@/components/ArticleHero';
import PublicKeyAnimation from '@/components/animations/PublicKeyAnimation';
import s from './page.module.css';

const HERO = {
  eyebrow: '№ 02 · In the editor’s drawer · Sketch',
  title: 'The two-key <em>trick.</em>',
  deck:
    'One key you hand out to strangers. One you guard with your life. Why this seemingly absurd setup is the <em>entire reason</em> the internet works at all. Coming soon.',
  badge: 'Preview · <b>key pair</b>',
};

const PLANNED_SCENES = [
  'The <em>locked box</em> · symmetric crypto’s hard problem',
  'The two-key idea · what if locking and <em>unlocking</em> were different?',
  'One-way functions · easy <em>forwards</em>, impossibly hard back',
  'RSA · multiply two primes, watch the wall <em>build itself</em>',
  'Signing · proving <em>you</em> wrote it without revealing how',
  'Why it all stops working when <em>quantum</em> computers grow up',
];

export default function PublicKeyPage() {
  return (
    <ArticleHero {...HERO} animation={<PublicKeyAnimation />}>
      <div className={s.toc}>
        <h4>Planned scenes</h4>
        <ol>
          {PLANNED_SCENES.map((scene, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: scene }} />
          ))}
        </ol>
      </div>
      <Link href="/" className={s.back}>← Back to the index</Link>
    </ArticleHero>
  );
}
