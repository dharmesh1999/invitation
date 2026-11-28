import { weddingData } from '../data/weddingData'
import { Carousel } from './Carousel'
import { Reveal } from './Reveal'

export function Couple() {
  return (
    <section id="our-story" className="story-section section-pad">
      <div className="story-layout mx-auto max-w-6xl">
        <Reveal className="story-copy">
          <p className="eyebrow text-maroon">Our story</p>
          <h2 className="section-title text-maroon">{weddingData.story.title}</h2>
          <div className="ornament" aria-hidden="true"><span>✦</span></div>
          <p className="mt-7 max-w-md text-base leading-8 text-brown/75">{weddingData.story.body}</p>
          <p className="mt-7 font-display text-2xl italic text-maroon">{weddingData.couple.groom} &amp; {weddingData.couple.bride}</p>
        </Reveal>
        <Reveal delay={.1}><Carousel photos={weddingData.photos} /></Reveal>
      </div>
    </section>
  )
}
