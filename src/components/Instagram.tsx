import { ArrowUpRight, Instagram as InstagramIcon } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { Reveal } from './Reveal'

export function Instagram() {
  return (
    <section className="social-section">
      <Reveal className="social-layout mx-auto max-w-5xl">
        <div className="social-tag">
          <span className="detail-icon" aria-hidden="true"><InstagramIcon size={24} strokeWidth={1.4} /></span>
          <div>
            <p className="eyebrow text-maroon">Share the love</p>
            <h2 className="font-display text-3xl italic text-maroon sm:text-4xl">{weddingData.couple.hashtag}</h2>
          </div>
        </div>
        <a href={weddingData.instagramUrl} target="_blank" rel="noreferrer" className="text-link">See the celebration <ArrowUpRight size={16} aria-hidden="true" /></a>
      </Reveal>
    </section>
  )
}
