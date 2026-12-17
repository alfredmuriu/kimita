'use client'

// "What it looks like": captioned photos of the signs. Clicking one opens it
// full size; arrow keys step through, Esc or a click outside closes.

import { useCallback, useEffect, useState } from 'react'
import styles from './signs.module.css'

interface GalleryPhoto {
  src: string
  caption: string
  /** Defaults to "<name>: <caption>". */
  alt?: string
  /** Which end of a tall photo to keep when the grid crops it; the centre by default. */
  position?: 'top' | 'bottom'
}

export default function PhotoGallery({ photos, name }: { photos: GalleryPhoto[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close, step])

  const current = open === null ? null : photos[open]

  return (
    <>
      <div className={styles.gallery}>
        {photos.map((p, i) => (
          <figure key={p.src} className={styles.galleryItem}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${p.caption}`}>
              <img src={p.src} alt={p.alt ?? `${name}: ${p.caption}`} loading={i === 0 ? 'eager' : 'lazy'} width={960} height={720} style={p.position && { objectPosition: p.position }} />
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      {current && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt ?? `${name}: ${current.caption}`} />
            <figcaption>
              {current.caption}
              <span>
                {open! + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className={styles.lightboxClose} onClick={close} aria-label="Close">
            ×
          </button>
          {photos.length > 1 && (
            <>
              <button type="button" className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo">
                ‹
              </button>
              <button type="button" className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo">
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
