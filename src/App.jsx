import Header from './components/Header'
import Hero from './components/Hero'
import PhotoStrip from './components/PhotoStrip'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Visit from './components/Visit'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <PhotoStrip />
        <About />
        <Services />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
