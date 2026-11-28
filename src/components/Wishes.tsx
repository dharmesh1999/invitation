import { type FormEvent, useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Wish = { id: number; name: string; message: string }
const initial: Wish[] = [{ id: 1, name: 'With love', message: 'May your new chapter be filled with laughter, patience and endless joy.' }]

export function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(() => {
    try { return JSON.parse(localStorage.getItem('dk-wishes') || 'null') || initial } catch { return initial }
  })
  const [error, setError] = useState('')
  useEffect(() => localStorage.setItem('dk-wishes', JSON.stringify(wishes)), [wishes])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || message.length < 3) return setError('Please add your name and a short wish.')
    setWishes(current => [{ id: Date.now(), name, message }, ...current])
    setError('')
    form.reset()
  }

  return (
    <section id="wishes" className="section-pad bg-[#fff8ef]">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Words we will treasure" title="Leave a Wish" />
        <div className="wishes-layout">
          <Reveal>
            <form onSubmit={submit} className="wishes-form">
              <label className="form-label">Your name<input name="name" className="form-input" autoComplete="name" placeholder="Name" /></label>
              <label className="form-label">Your wish<textarea name="message" className="form-input min-h-32 resize-y" placeholder="Write from the heart…" maxLength={280} /></label>
              {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
              <button className="button-primary" type="submit">Share your wish <Send size={15} aria-hidden="true" /></button>
            </form>
          </Reveal>
          <Reveal delay={.12} className="wishes-list">
            <div aria-live="polite">
              {wishes.map(wish => (
                <blockquote key={wish.id} className="wish-card">
                  <span className="wish-quote" aria-hidden="true">“</span>
                  <p className="font-display text-xl italic leading-8 text-maroon sm:text-2xl">{wish.message}</p>
                  <footer className="eyebrow mt-5 text-brown/75">— {wish.name}</footer>
                </blockquote>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
