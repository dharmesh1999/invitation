import { weddingData } from '../data/weddingData'
import { Reveal } from './Reveal'

export function Invitation() {
  return (
    <section id="invitation" className="invitation-section section-pad paper-pattern text-center">
      <Reveal className="invitation-card mx-auto max-w-5xl">
        <div className="invitation-blessing">
          <span className="invitation-seal" aria-hidden="true">ॐ</span>
          <p className="font-display text-xl italic text-maroon">Shree Ganeshaya Namah</p>
          <p className="mt-7 text-sm leading-7 text-brown/75">Together with the blessings of their families</p>
          <div className="mt-4 space-y-1 font-display text-lg text-brown sm:text-xl">
            <p>{weddingData.families.groom}</p>
            <p className="text-[#866636]">&amp;</p>
            <p>{weddingData.families.bride}</p>
          </div>
        </div>
        <div className="invitation-names">
          <p className="eyebrow text-maroon">Joyfully invite you to celebrate</p>
          <h2 className="invitation-title">
            {weddingData.couple.groom}<span className="invitation-amp">&amp;</span>{weddingData.couple.bride}
          </h2>
          <time className="eyebrow text-brown/75" dateTime={weddingData.weddingDate}>{weddingData.displayDate}</time>
        </div>
      </Reveal>
    </section>
  )
}
