import { Reveal } from './Reveal'

type Props = { eyebrow: string; title: string; light?: boolean; className?: string }

export function SectionHeading({ eyebrow, title, light = false, className = '' }: Props) {
  return (
    <Reveal className={`text-center ${className}`}>
      <p className={`eyebrow ${light ? 'text-[#e1c591]' : 'text-maroon'}`}>{eyebrow}</p>
      <h2 className={`section-title ${light ? 'text-ivory' : 'text-maroon'}`}>{title}</h2>
      <div className="ornament" aria-hidden="true"><span>✦</span></div>
    </Reveal>
  )
}
