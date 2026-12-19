import { Phone } from 'lucide-react'
import { business } from '../data/businessInfo'
import { storefront } from '../data/gallery'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section about">
      <Reveal className="card clay">
        <h2>About the shop</h2>
        <p>{business.name} is a tattoo shop at {business.street} in {business.locality}, New Jersey.</p>
        <p>The work shown on this site ranges from black and grey portraits and roses to colour pieces, lettering and fine-line designs.</p>
      </Reveal>
      <Reveal className="card cta clay-dark" delay={120} style={{ '--bg': `url(${storefront})` }}>
        <h2>Have an idea?</h2>
        <p>Call the shop and talk it through.</p>
        <a className="btn btn-primary" href={business.phoneHref}><Phone size={20} aria-hidden="true" /> {business.phoneDisplay}</a>
      </Reveal>
    </section>
  )
}
