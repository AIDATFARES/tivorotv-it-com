import Image from 'next/image';
import { posterRows } from '@/data/content';

/**
 * Two rows of small posters drifting sideways in an endless loop (row one to
 * the left, row two to the right). Each row is rendered twice so the loop is
 * seamless; the copy is hidden from assistive tech. Hovering pauses the band
 * and prefers-reduced-motion stops it (see tt.css).
 */
export default function PosterMarquee() {
  return (
    <div className="pm" role="region" aria-label="Films and series from the on-demand library">
      {posterRows.map((row, r) => (
        <div key={r} className={`pm__row pm__row--${r % 2 ? 'right' : 'left'}`}>
          <ul className="pm__track" style={{ '--n': row.length }}>
            {[0, 1].map((copy) =>
              row.map((p) => (
                <li key={`${copy}-${p.src}`} className="pm__item" aria-hidden={copy ? true : undefined}>
                  <Image src={p.src} alt={copy ? '' : `${p.title} poster`} width={120} height={180} sizes="120px" loading="lazy" unoptimized />
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
