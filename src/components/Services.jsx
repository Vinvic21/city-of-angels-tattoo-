import { Brush, Moon, Palette, Type } from 'lucide-react'
import { services } from '../data/businessInfo'
import Reveal from './Reveal'

const icons = [Brush, Moon, Palette, Type]

export default function Services() {
  return (
    <section id="services" className="section">
      <h2 className="section-title">What you can ask about</h2>
      <div className="service-grid">
        {services.map((s, i) => {
          const Icon = icons[i]
          return (
            <Reveal key={s.title} className="card clay service" delay={i * 80}>
              <span className="disc clay-sm" aria-hidden="true"><Icon size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
