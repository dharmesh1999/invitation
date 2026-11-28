import { CalendarHeart, ChevronRight, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { weddingData } from '../data/weddingData'
import { Reveal } from './Reveal'

const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Dharmesh & Krutika — Wedding')}&dates=20270302T013000Z/20270302T073000Z&details=${encodeURIComponent('Celebrate the wedding of Dharmesh and Krutika')}`

export function DateReveal() {
  const [revealed, setRevealed] = useState(false)
  const revealedDate = useRef<HTMLTimeElement>(null)
  const [day, month, year] = weddingData.displayDate.split(' ')

  useEffect(() => {
    if (revealed) revealedDate.current?.focus({ preventScroll: true })
  }, [revealed])

  return (
    <section className="date-section section-pad">
      <Reveal className="date-layout mx-auto max-w-5xl">
        <div className="date-intro">
          <div className="ornament" aria-hidden="true"><span>✦</span></div>
          <h2 className="section-title text-maroon">Save our date</h2>
          <p className="mt-4 font-display text-lg italic text-brown/75">When two stories become one</p>
        </div>
        <div className={`date-ticket ${revealed ? 'is-revealed' : ''}`}>
          <div className="date-ticket-content" id="wedding-date" inert={!revealed}>
            <Sparkles size={22} strokeWidth={1.4} className="text-[#916d39]" aria-hidden="true" />
            <time ref={revealedDate} tabIndex={-1} dateTime={weddingData.weddingDate} className="date-ticket-date">
              <span className="date-day">{day}</span>{' '}
              <span className="date-month">{month}{' '}<small>{year}</small></span>
            </time>
            <a href={calendarUrl} target="_blank" rel="noreferrer" className="text-link">Add to calendar <ChevronRight size={15} aria-hidden="true" /></a>
          </div>
          <button type="button" onClick={() => setRevealed(true)} inert={revealed} aria-expanded={revealed} aria-controls="wedding-date" className="date-ticket-cover">
            <CalendarHeart size={34} strokeWidth={1.25} aria-hidden="true" />
            <span className="font-display text-3xl text-ivory">Reveal the Date</span>
            <span className="eyebrow">Tap to unfold</span>
          </button>
        </div>
      </Reveal>
    </section>
  )
}
