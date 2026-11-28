import { ArrowUpRight, BellRing, ChevronRight, MapPin, Phone } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

const cards = [
  { Icon: MapPin, title: 'The Venue', text: `${weddingData.venue.name}\n${weddingData.venue.address}`, href: weddingData.venue.mapUrl, cta: 'Open in maps' },
  { Icon: Phone, title: 'Need a Hand?', text: `${weddingData.contact.label}\n${weddingData.contact.phone}`, href: `tel:${weddingData.contact.phone.replace(/\s/g, '')}`, cta: 'Call us' },
  { Icon: BellRing, title: 'A Gentle Note', text: 'Traditional Indian festive attire\nCeremonies begin on time', href: '#rsvp', cta: 'Confirm attendance' },
]

export function ThingsToKnow() {
  return (
    <section className="section-pad bg-[#fff8ef]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Guest information" title="Things to Know" />
        <div className="details-grid">
          {cards.map(({ Icon, title, text, href, cta }, index) => {
            const external = href.startsWith('http')
            const Arrow = external ? ArrowUpRight : ChevronRight

            return (
              <Reveal key={title} className="h-full" delay={index * .09}>
                <article className="detail-card">
                  <span className="detail-icon" aria-hidden="true"><Icon size={23} strokeWidth={1.35} /></span>
                  <h3 className="mt-5 font-display text-2xl text-maroon">{title}</h3>
                  <p className="mb-6 mt-3 whitespace-pre-line text-sm leading-7 text-brown/75">{text}</p>
                  <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="text-link mt-auto self-start">{cta} <Arrow size={15} aria-hidden="true" /></a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
