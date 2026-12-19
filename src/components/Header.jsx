import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { business } from '../data/businessInfo'

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Visit', '#visit'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <header className="header">
      <div className="header-pill clay">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">CA</span>
          <span>{business.name}</span>
        </a>
        <nav id="site-nav" className={`nav ${open ? 'nav-open' : ''}`} aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn btn-primary btn-call" href={business.phoneHref}>
          <Phone size={18} aria-hidden="true" /> <span>Call</span>
        </a>
        <button className="menu-btn clay-sm" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
    </header>
  )
}
