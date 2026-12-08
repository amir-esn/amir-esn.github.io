import { useEffect, useRef, useState } from 'react';

/**
 * Screenshot grid. Clicking an image opens it full size in a dialog (Esc or the button closes it).
 * Without JavaScript the link still opens the image file. Images keep their own aspect ratio.
 */
export default function Gallery({ images, lang, labels }) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    const d = dialog.current;
    if (index !== null && d && !d.open) d.showModal();
  }, [index]);

  const step = (delta) => setIndex((i) => (i + delta + images.length) % images.length);
  const current = index !== null ? images[index] : null;

  return (
    <>
      <div className="gallery">
        {images.map((img, i) => (
          <figure key={img.src} className={img.src.includes('mobile') ? 'shot shot-mobile' : 'shot'}>
            <a href={img.src} aria-label={`${labels.open}: ${img.caption[lang]}`} onClick={(e) => { e.preventDefault(); setIndex(i); }}>
              <img src={img.src} alt={img.caption[lang]} loading="lazy" decoding="async" />
              <span className="zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8M10.5 7.5v6M7.5 10.5h6" /></svg></span>
            </a>
            <figcaption>{img.caption[lang]}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={current?.caption[lang]} onClose={() => setIndex(null)}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        {current && (
          <figure>
            <img src={current.src} alt={current.caption[lang]} />
            <figcaption>{current.caption[lang]}</figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          {images.length > 1 && <button type="button" className="btn ghost small" onClick={() => step(-1)}>{labels.prev}</button>}
          {images.length > 1 && <button type="button" className="btn ghost small" onClick={() => step(1)}>{labels.next}</button>}
          <button type="button" className="btn small" onClick={() => dialog.current.close()} autoFocus>{labels.close}</button>
        </div>
      </dialog>
    </>
  );
}
