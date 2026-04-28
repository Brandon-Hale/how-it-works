'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { articles } from '@/lib/articles';

export default function Header() {
  const pathname = usePathname();

  // Match /<category>/<slug> for article pages
  const articleMatch = pathname?.match(/^\/([^/]+)\/([^/]+)\/?$/);
  const article = articleMatch
    ? articles.find((a) => a.category === articleMatch[1] && a.slug === articleMatch[2])
    : undefined;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-7 py-4 backdrop-blur-md"
            style={{ background: 'linear-gradient(to bottom, rgba(14,16,20,.92), rgba(14,16,20,0))' }}>
      <Link href="/" className="flex items-center gap-3 font-serif font-medium text-paper no-underline">
        <span
          className="inline-block w-7 h-7 rounded-full"
          style={{
            background: 'conic-gradient(from 220deg, #e8b04a, #7ab8ff, #f06b5f, #e8b04a)',
            boxShadow: 'inset 0 0 0 4px #0e1014',
          }}
          aria-hidden="true"
        />
        <span className="text-[15px]">
          How does <em className="italic text-accent font-medium">it</em> work?
        </span>
      </Link>

      <div className="font-mono text-[11px] text-muted tracking-wider flex items-center gap-5">
        {article ? (
          <>
            <span>№ {article.number} · {article.category.toUpperCase()}</span>
            <Link href="/" className="text-muted hover:text-paper no-underline">
              ↩ Index
            </Link>
          </>
        ) : (
          <span>VOL.&nbsp;01 &nbsp;·&nbsp; A FIELD GUIDE</span>
        )}
      </div>
    </header>
  );
}
