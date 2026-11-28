import { ArrowUp, Heart } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { Reveal } from './Reveal'

export function Footer() {
  return (
    <footer className="page-footer velvet-section px-5 py-20 text-center">
      <Reveal className="mx-auto max-w-3xl">
        <div className="ornament" aria-hidden="true"><Heart size={13} fill="currentColor" /></div>
        <p className="mt-5 font-display text-2xl italic text-[#e1c591]">With love</p>
        <p className="mt-3 font-display text-4xl text-ivory sm:text-6xl">{weddingData.couple.groom} &amp; {weddingData.couple.bride}</p>
        <p className="eyebrow mt-7 text-[#e1c591]">{weddingData.displayDate}</p>
        <a href="#home" className="text-link mt-9">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </Reveal>
    </footer>
  )
}
