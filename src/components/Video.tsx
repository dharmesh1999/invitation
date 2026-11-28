import { Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './SectionHeading'
import { weddingData } from '../data/weddingData'
import { Reveal } from './Reveal'

export function Video() {
  const [playing, setPlaying] = useState(false)
  const player = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (playing) player.current?.focus({ preventScroll: true })
  }, [playing])

  return (
    <section className="section-pad bg-[#fff8ef]">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Our pre-wedding film" title="Before Forever" />
        <Reveal className="film-frame" delay={.08}>
          {playing ? (
            <iframe
              ref={player}
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${weddingData.youtubeId}?autoplay=1`}
              title="Dharmesh and Krutika pre-wedding film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="film-play aspect-video w-full">
              <img src={weddingData.videoPoster} alt="" loading="lazy" />
              <span className="film-play-label eyebrow"><Play size={15} fill="currentColor" aria-hidden="true" /> Watch the film</span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  )
}
