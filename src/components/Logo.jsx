'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white "T" with a sand play triangle on a flat crimson tile (same drawing as public/brand/tivorotv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="12" fill="#c42f40" />
      <rect x="14" y="16" width="30" height="8" rx="2" fill="#ffffff" />
      <rect x="25" y="16" width="8" height="32" rx="2" fill="#ffffff" />
      <path d="M40 34l12 7-12 7z" fill="#e6d3a3" />
    </svg>
  );
}

/** TivoroTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="TivoroTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Tivoro</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
