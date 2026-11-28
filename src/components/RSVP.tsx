import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Heart, X } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Attendance = 'yes' | 'no'
const choices = [
  { value: 'yes', label: 'Joyfully accepts', Icon: Check },
  { value: 'no', label: 'Sadly declines', Icon: X },
] as const

export function RSVP() {
  const [attendance, setAttendance] = useState<Attendance | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const reduceMotion = useReducedMotion()
  const transition = { duration: reduceMotion ? 0 : .26 }

  function choose(value: Attendance) {
    setAttendance(value)
    setSubmitted(false)
    setError('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!data.get('name')?.toString().trim()) return setError('Please tell us your name.')
    if (attendance === 'yes' && !data.get('guests')) return setError('Please select your party size.')
    setError('')
    setSubmitted(true)
  }

  return (
    <section id="rsvp" className="section-pad rsvp-section paper-pattern">
      <Reveal className="rsvp-panel mx-auto max-w-3xl">
        <SectionHeading eyebrow="Kindly reply by 01 February" title="Will you join us?" />
        <div className="rsvp-choices" role="group" aria-label="Attendance">
          {choices.map(({ value, label, Icon }) => (
            <button key={value} type="button" onClick={() => choose(value)} className="rsvp-choice" aria-pressed={attendance === value}>
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {attendance && !submitted && (
            <motion.div key={attendance} className="overflow-hidden" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0 }} transition={transition}>
              <form className="rsvp-form" onSubmit={submit} noValidate>
                <label className="form-label">Your full name<input className="form-input" name="name" autoComplete="name" required placeholder="Name" /></label>
                {attendance === 'yes' && (
                  <>
                    <label className="form-label">Number attending
                      <select className="form-input" name="guests" required defaultValue="">
                        <option value="" disabled>Select party size</option>
                        <option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5+ guests</option>
                      </select>
                    </label>
                    <label className="form-label">Dietary notes<textarea className="form-input min-h-24 resize-y" name="dietary" placeholder="Anything we should know?" /></label>
                  </>
                )}
                {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
                <button className="button-primary" type="submit">Send RSVP <Heart size={15} aria-hidden="true" /></button>
              </form>
            </motion.div>
          )}
          {submitted && (
            <motion.div key="submitted" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={transition} className="rsvp-response" role="status">
              <Heart className="mx-auto text-maroon" size={25} strokeWidth={1.35} aria-hidden="true" />
              <h3 className="mt-4 font-display text-3xl text-maroon">Thank you</h3>
              <p className="mt-3 text-sm leading-7 text-brown/75">Your response has been noted. {attendance === 'yes' ? 'We cannot wait to celebrate together.' : 'You will be warmly missed.'}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  )
}
