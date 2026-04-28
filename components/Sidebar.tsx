'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import { categories, articles, articleHref, type Article } from '@/lib/articles';
import s from './Sidebar.module.css';

const stripHtml = (str: string) => str.replace(/<[^>]*>/g, '');

const STATUS_CLASS: Record<Article['status'], string> = {
  live: s.statusLive,
  sketch: s.statusSketch,
  drafting: s.statusDrafting,
};

const STATUS_LABEL: Record<Article['status'], string> = {
  live: 'Live',
  sketch: 'Sketch',
  drafting: 'Drafting',
};

export default function Sidebar() {
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((a) => {
      const haystack = [
        stripHtml(a.title),
        a.blurb,
        a.tags.join(' '),
        a.category,
        categories.find((c) => c.slug === a.category)?.label ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={s.toggle}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24">
          {open ? (
            <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          )}
        </svg>
      </button>

      <div
        className={`${s.backdrop} ${open ? s.backdropOpen : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <aside className={`${s.sidebar} ${open ? s.sidebarOpen : ''}`}>
        <div className={s.searchWrap}>
          <svg className={s.searchIcon} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className={s.searchInput}
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search articles"
          />
        </div>

        <nav className={s.list}>
          {categories.map((cat) => {
            const items = filtered.filter((a) => a.category === cat.slug);
            if (items.length === 0) return null;
            return (
              <div key={cat.slug} className={s.category}>
                <div className={s.categoryLabel}>{cat.label}</div>
                {items.map((a) => {
                  const href = articleHref(a);
                  const active = pathname === href;
                  return (
                    <Link
                      key={a.slug}
                      href={href}
                      className={`${s.link} ${active ? s.active : ''}`}
                      onClick={close}
                    >
                      <div className={s.linkRow}>
                        <span className={s.num}>№ {a.number}</span>
                        <span
                          className={s.title}
                          dangerouslySetInnerHTML={{ __html: a.title }}
                        />
                      </div>
                      <div>
                        <span className={`${s.statusDot} ${STATUS_CLASS[a.status]}`} />
                        <span className={s.statusText}>{STATUS_LABEL[a.status]}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className={s.empty}>No matches.</div>
          )}
        </nav>
      </aside>
    </>
  );
}
