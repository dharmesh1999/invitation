import { easeInOut, easeOut, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { weddingData } from '../data/weddingData'

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 155, damping: 28, mass: .85 })
  const scale = useTransform(progress, [0, .82], [1, 1.42], { ease: easeOut })
  const leftX = useTransform(progress, [.07, .84], ['0%', '-46%'], { ease: easeInOut })
  const rightX = useTransform(progress, [.07, .84], ['0%', '46%'], { ease: easeInOut })
  const templeOpacity = useTransform(progress, [.66, .98], [1, 0], { ease: easeInOut })
  const copyOpacity = useTransform(progress, [.04, .36], [1, 0], { ease: easeInOut })
  const copyY = useTransform(progress, [0, .36], [0, -24], { ease: easeOut })
  const glowOpacity = useTransform(progress, [.12, .58, .94], [0, .76, 0], { ease: easeInOut })

  return (
    <section ref={section} id="home" className="hero relative isolate flex min-h-[100svh] overflow-hidden bg-[#74c9ef] text-white">
      <div className="cloud cloud-one" aria-hidden="true" /><div className="cloud cloud-two" aria-hidden="true" /><div className="cloud cloud-three" aria-hidden="true" />
      <motion.div style={reduceMotion ? undefined : { opacity: copyOpacity, y: copyY }} className="hero-copy relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-[12svh] text-center">
        <p className="eyebrow text-white/90">A celebration of love</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(3.3rem,10vw,7.4rem)] italic leading-[.9] tracking-[-.035em] drop-shadow-sm">
          {weddingData.couple.groom} <span className="block text-[.46em] not-italic leading-[1.1]">weds</span> {weddingData.couple.bride}
        </h1>
        <p className="mt-5 font-sans text-sm tracking-[.32em] sm:text-base">{weddingData.displayDate}</p>
      </motion.div>

      <motion.div aria-hidden="true" style={{ opacity: reduceMotion ? 0 : glowOpacity }} className="pointer-events-none absolute bottom-0 left-1/2 z-[5] h-[55%] w-[42%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,#fff5cb_0%,rgba(255,237,172,.55)_35%,transparent_72%)] blur-xl" />
      <motion.div style={reduceMotion ? undefined : { scale, opacity: templeOpacity }} className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-10 mx-auto h-[59svh] max-h-[780px] min-h-[390px] w-[min(95vw,920px)] origin-bottom">
        <motion.div style={reduceMotion ? undefined : { x: leftX }} className="absolute inset-0 overflow-hidden [clip-path:inset(0_50%_0_0)] will-change-transform">
          <img src="/temple-transparent.webp" alt="" fetchPriority="high" className="h-full w-full object-contain object-bottom" />
        </motion.div>
        <motion.div style={reduceMotion ? undefined : { x: rightX }} className="absolute inset-0 overflow-hidden [clip-path:inset(0_0_0_50%)] will-change-transform">
          <img src="/temple-transparent.webp" alt="Colorful South Indian temple gateway" className="h-full w-full object-contain object-bottom" />
        </motion.div>
      </motion.div>

      <motion.a style={reduceMotion ? undefined : { opacity: copyOpacity }} href="#invitation" className="hero-scroll absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[.25em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Scroll to explore the invitation">
        Scroll to explore <ChevronDown size={17} />
      </motion.a>
    </section>
  )
}
