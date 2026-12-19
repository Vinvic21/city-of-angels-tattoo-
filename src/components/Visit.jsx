import { Phone, MapPin } from 'lucide-react'
import { business, hours, dayNames } from '../data/businessInfo'
import { formatRange } from '../utils/hours'
import { storefront } from '../data/gallery'
import useOpenStatus from '../hooks/useOpenStatus'
import StatusChip from './StatusChip'
import Reveal from './Reveal'

export default function Visit() {
  const { today } = useOpenStatus()
  return (
    <section id="visit" className="visit slab" style={{ '--bg': `url(${storefront})` }}>
      <h2 className="section-title light">Visit the shop</h2>
      <div className="visit-grid">
        <Reveal className="card clay">
          <h3>Opening hours</h3>
          <StatusChip />
          <table className="hours">
            <tbody>
              {dayNames.map((d, i) => (
                <tr key={d} className={i === today ? 'today' : ''} aria-current={i === today ? 'date' : undefined}>
                  <th scope="row">{d}</th>
                  <td>{hours[i] ? formatRange(hours[i]) : 'Closed'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal className="card clay" delay={120}>
          <h3>Find us</h3>
          <address>
            {business.name}<br />
            {business.street}<br />
            {business.locality}, {business.region} {business.postalCode}
          </address>
          <div className="actions">
            <a className="btn btn-primary" href={business.phoneHref}><Phone size={20} aria-hidden="true" /> {business.phoneDisplay}</a>
            <a className="btn btn-secondary" href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={20} aria-hidden="true" /> Get directions <span className="sr">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
