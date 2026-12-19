import { business } from '../data/businessInfo'

export default function Footer() {
  return (
    <footer className="footer slab-dark">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{business.name}</p>
          <address>{business.street}, {business.locality}, {business.region} {business.postalCode}</address>
        </div>
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </nav>
        <div>
          <a href={business.phoneHref}>{business.phoneDisplay}</a>
          <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions <span className="sr">(opens in a new tab)</span></a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {business.name}</p>
    </footer>
  )
}
