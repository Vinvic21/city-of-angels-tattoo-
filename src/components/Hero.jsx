import { Phone, MapPin } from 'lucide-react'
import { business } from '../data/businessInfo'
import { gallery, storefront } from '../data/gallery'
import StatusChip from './StatusChip'

const pick = (t) => gallery.find((g) => g.title === t)
const tiles = [pick('Wolf portrait'), pick('Cardinal and magnolia'), pick('Numerals and roses')]

export default function Hero() {
  return (
    <section id="top" className="hero slab" style={{ '--bg': `url(${storefront})` }}>
      <div className="hero-text">
        <StatusChip className="pop" />
        <h1 className="pop" style={{ '--d': '80ms' }}>{business.name}</h1>
        <p className="lead pop" style={{ '--d': '160ms' }}>
          A tattoo shop on Georges Rd in North Brunswick, New Jersey. Call to talk about your next piece.
        </p>
        <div className="actions pop" style={{ '--d': '240ms' }}>
          <a className="btn btn-primary" href={business.phoneHref}><Phone size={20} aria-hidden="true" /> Call the shop</a>
          <a className="btn btn-light" href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={20} aria-hidden="true" /> Get directions <span className="sr">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="collage" aria-label="Examples of tattoo work">
        {tiles.map((t, i) => (
          <figure key={t.title} className={`frame clay tile-${i + 1} pop`} style={{ '--d': `${200 + i * 120}ms` }}>
            <img src={t.src} alt={t.alt} width={t.width} height={t.height} {...(i === 0 ? { fetchpriority: 'high' } : { loading: 'lazy' })} />
          </figure>
        ))}
        <p className="badge clay-sm pop" style={{ '--d': '700ms' }}>Freehand and custom designs</p>
      </div>
    </section>
  )
}
