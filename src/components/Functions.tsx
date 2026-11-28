import { Flower2, Music2, Gem } from 'lucide-react'
import { weddingData, type Celebration } from '../data/weddingData'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

const icons = { henna: Flower2, music: Music2, rings: Gem }

function FunctionCard({ event, index }: { event: Celebration; index: number }) {
  const Icon = icons[event.icon]

  return (
    <Reveal className="h-full" delay={index * .1}>
      <article className="celebration-card">
        <span className="celebration-icon" aria-hidden="true"><Icon size={27} strokeWidth={1.25} /></span>
        <p className="eyebrow text-[#e1c591]">{event.eyebrow}</p>
        <h3 className="mt-2 font-display text-[clamp(1.65rem,2.7vw,2.35rem)] leading-tight text-ivory">{event.title}</h3>
        <div className="celebration-time">
          <p className="text-sm font-semibold text-[#f5dfb3]">{event.date}</p>
          <p className="mt-1 text-sm text-ivory">{event.time}</p>
        </div>
        <p className="mt-5 text-sm leading-7 text-ivory/75">{event.note}</p>
      </article>
    </Reveal>
  )
}

export function Functions() {
  return (
    <section id="celebrations" className="section-pad velvet-section">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Wedding schedule" title="The Celebrations" light />
        <div className="celebration-grid">
          {weddingData.celebrations.map((event, index) => <FunctionCard key={event.title} event={event} index={index} />)}
        </div>
      </div>
    </section>
  )
}
