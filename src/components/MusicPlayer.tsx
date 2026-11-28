import { Music, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  useEffect(() => () => { audioRef.current?.pause() }, [])
  async function toggle() {
    if (!audioRef.current) { audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_2b4a2ce008.mp3?filename=indian-music-with-sitar-tanpura-and-sarangi-7456.mp3'); audioRef.current.loop = true; audioRef.current.volume = .3 }
    if (playing) audioRef.current.pause(); else { try { await audioRef.current.play() } catch { return } }
    setPlaying(!playing)
  }
  return (
    <button type="button" onClick={toggle} className="music-button fixed z-50 flex items-center gap-2 px-3.5 py-2.5 text-[10px] uppercase tracking-[.13em] shadow-lg" aria-label={playing ? 'Pause ambient wedding music' : 'Play ambient wedding music'}>
      <Music size={14} aria-hidden="true" /><span className="hidden sm:inline">Our melody</span>{playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
    </button>
  )
}
