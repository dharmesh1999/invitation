import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'

type Photo = { src: string; alt: string }

export function Carousel({ photos }: { photos: readonly Photo[] }) {
  const [active, setActive] = useState(0)
  const move = (step: number) => setActive(current => (current + step + photos.length) % photos.length)

  return (
    <div className="gallery-frame" role="region" aria-roledescription="carousel" aria-label="Couple photographs">
      <div className="gallery-photos">
        {photos.map((photo, index) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={active !== index}
            loading="lazy"
            decoding="async"
            className={active === index ? 'is-active' : ''}
          />
        ))}
      </div>
      <div className="gallery-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous photograph" className="carousel-button"><ArrowLeft size={18} /></button>
        <p className="gallery-count" aria-live="polite"><span className="sr-only">Photograph </span>{String(active + 1).padStart(2, '0')} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {String(photos.length).padStart(2, '0')}</p>
        <button type="button" onClick={() => move(1)} aria-label="Next photograph" className="carousel-button"><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}
