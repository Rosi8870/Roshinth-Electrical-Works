'use client';

import { useEffect, useState } from 'react';

export interface GalleryItemData {
  webp: string;
  fallback: string;
  alt: string;
  title: string;
  subtitle: string;
  width: number;
  height: number;
}

export default function GalleryGrid({ items }: { items: GalleryItemData[] }) {
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const markLoaded = (key: string) => {
    setLoadedMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div className="masonry-gallery mt-5 reveal-up delay-2">
        {items.map((item, idx) => (
          <div
            key={item.webp}
            className={`gallery-item${loadedMap[item.webp] ? '' : ' skeleton'}`}
            style={{ aspectRatio: `${item.width}/${item.height}` }}
            onClick={() => setLightboxIndex(idx)}
          >
            <picture>
              <source srcSet={item.webp} type="image/webp" />
              <img
                loading="lazy"
                decoding="async"
                width={item.width}
                height={item.height}
                src={item.fallback}
                alt={item.alt}
                onLoad={() => markLoaded(item.webp)}
              />
            </picture>
            <div className="overlay">
              <div className="overlay-content">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeItem && (
        <div
          id="lightbox"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 3000,
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <span
            className="close"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
          >
            <i className="fas fa-times" />
          </span>
          <img
            className="lightbox-img"
            src={activeItem.webp}
            alt={activeItem.alt}
          />
          <span
            className="prev"
            aria-label="Previous image"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev === null ? null : (prev - 1 + items.length) % items.length
              )
            }
          >
            <i className="fas fa-chevron-left" />
          </span>
          <span
            className="next"
            aria-label="Next image"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev === null ? null : (prev + 1) % items.length
              )
            }
          >
            <i className="fas fa-chevron-right" />
          </span>
        </div>
      )}
    </>
  );
}
