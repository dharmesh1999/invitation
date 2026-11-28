import { useEffect, useState } from 'react'
import { weddingData } from '../data/weddingData'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

function getTime() {
  const distance = Math.max(0, new Date(weddingData.weddingDate).getTime() - Date.now())
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor(distance / 3600000) % 24,
    minutes: Math.floor(distance / 60000) % 60,
    seconds: Math.floor(distance / 1000) % 60,
  }
}

export function Countdown() {
  const [time, setTime] = useState(getTime)
  useEffect(() => {
    const id = window.setInterval(() => setTime(getTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section className="countdown-section section-pad velvet-section text-center">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Wedding countdown" title="The sweetest wait" light />
        <Reveal className="countdown-grid" delay={.1}>
          {Object.entries(time).map(([label, value]) => (
            <div key={label} className="countdown-unit">
              <p className="countdown-value" key={value}>{String(value).padStart(2, '0')}</p>
              <p className="eyebrow">{label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
