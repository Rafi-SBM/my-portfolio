'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface HackathonGalleryProps {
  images: string[];
  title: string;
}

export default function HackathonGallery({ images, title }: HackathonGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    const onClose = () => setLightboxOpen(false);
    dialog?.addEventListener('close', onClose);
    return () => dialog?.removeEventListener('close', onClose);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  if (!images || images.length === 0) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div className="gallery-widget">
      <div className="gallery-stage">
        <button
          type="button"
          className="gallery-image-trigger"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open fullscreen photo ${activeIndex + 1} of ${images.length} for ${title}`}
        >
          <img
            src={images[activeIndex]}
            alt={`${title} photo ${activeIndex + 1} of ${images.length}`}
            className="gallery-main-img"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </button>
      </div>

      <div className="gallery-controls-bar">
        <span className="gallery-counter">
          {activeIndex + 1} / {images.length}
        </span>
        <div className="gallery-step-controls">
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={prev}
                aria-label={`Previous ${title} photo`}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={next}
                aria-label={`Next ${title} photo`}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </>
          )}
          <button
            type="button"
            className="gallery-expand-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand ${title} photo`}
          >
            <Maximize2 size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label={`${title} thumbnails`}>
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              className={`gallery-thumb ${idx === activeIndex ? 'is-active' : ''}`}
              aria-label={`View photo ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={src} alt="" loading="lazy" decoding="async" fetchPriority="low" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={lightboxRef}
        className="lightbox-dialog"
        aria-label={`${title} photo gallery`}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setLightboxOpen(false);
        }}
      >
        <div className="lightbox-inner">
          <div className="lightbox-bar">
            <div className="lightbox-title-group">
              <strong>{title}</strong>
              <span className="mono-num">
                Photo {activeIndex + 1} of {images.length}
              </span>
            </div>
            <div className="lightbox-bar-actions">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={prev}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={next}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </>
              )}
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo gallery"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {lightboxOpen && (
            <img
              src={images[activeIndex]}
              alt={`${title} fullscreen photo ${activeIndex + 1}`}
              className="lightbox-img"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
