import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/gallery'
import Reveal from './Reveal'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const n = gallery.length

  useEffect(() => {
    const d = dialog.current
    if (index === null) return
    if (!d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [index])

  const close = () => { dialog.current?.close(); setIndex(null) }
  const step = (dir) => setIndex((i) => (i + dir + n) % n)
  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const current = index === null ? null : gallery[index]

  return (
    <section id="gallery" className="gallery slab">
      <h2 className="section-title light">Recent work</h2>
      <Reveal className="masonry">
        {gallery.map((g, i) => (
          <button key={g.src} type="button" className="tile frame clay-dark-sm" onClick={() => setIndex(i)} aria-label={`Open photo: ${g.title}`}>
            <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" />
          </button>
        ))}
      </Reveal>
      <dialog ref={dialog} className="lightbox" onClose={() => setIndex(null)} onKeyDown={onKey} aria-label="Photo viewer">
        {current && (
          <div className="lb-inner">
            <img src={current.src} alt={current.alt} width={current.width} height={current.height} />
            <p className="lb-caption">{current.title} ({index + 1} of {n})</p>
            <button type="button" className="lb-btn lb-prev clay-sm" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /><span className="sr">Previous photo</span></button>
            <button type="button" className="lb-btn lb-next clay-sm" onClick={() => step(1)}><ChevronRight aria-hidden="true" /><span className="sr">Next photo</span></button>
            <button type="button" className="lb-btn lb-close clay-sm" onClick={close}><X aria-hidden="true" /><span className="sr">Close photo viewer</span></button>
          </div>
        )}
      </dialog>
    </section>
  )
}
