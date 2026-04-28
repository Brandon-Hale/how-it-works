import ArticleCard from '@/components/ArticleCard';
import { categories, articlesByCategory } from '@/lib/articles';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <main className={styles.main}>
        <div className={styles.eyebrow}>A scroll-driven field guide to invisible machinery</div>
        <h1 className={styles.h1}>
          The things
          <br />
          you use every day,
          <br />
          <span className={styles.work}>explained</span>{' '}
          <em className={styles.em}>slowly.</em>
        </h1>
        <p className={styles.lede}>
          Every page is a single, scroll-driven essay. Pinned scenes, animated diagrams,
          and a writing voice that <em>actually</em> wants you to understand. Start with
          something invisible. Like the handshake your browser does before this page
          even loads.
        </p>

        {categories.map((cat) => {
          const items = articlesByCategory(cat.slug);
          if (items.length === 0) return null;
          return (
            <section key={cat.slug} className={styles.categorySection}>
              <div className={styles.categoryHead}>
                <h2 className={styles.categoryLabel}>{cat.label}</h2>
                {cat.description && (
                  <p className={styles.categoryDesc}>{cat.description}</p>
                )}
              </div>
              <div className={styles.grid}>
                {items.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <footer className={styles.footer}>
        <div>
          <h4>The premise</h4>
          <p>
            Most explainers race. This one pins a single idea to your screen and waits
            for you to scroll. Every diagram is drawn live in your browser, every line
            of math optional, every analogy earns its keep.
          </p>
        </div>
        <div>
          <h4>Built by</h4>
          <p>One curious editor and a lot of CSS. Typeset in Fraunces, Inter, and JetBrains Mono.</p>
        </div>
        <div>
          <h4>Issue</h4>
          <p>
            Vol. 01, Spring 2026
            <br />
            Edition: web
          </p>
        </div>
      </footer>
    </>
  );
}
