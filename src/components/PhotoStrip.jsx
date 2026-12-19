import { gallery } from '../data/gallery'

export default function PhotoStrip() {
  const items = [...gallery, ...gallery]
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {items.map((g, i) => (
          <span key={i} className="strip-item clay-sm"><img src={g.src} alt="" width={g.width} height={g.height} loading="lazy" /></span>
        ))}
      </div>
    </div>
  )
}
