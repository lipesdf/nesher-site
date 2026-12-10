import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Fleet from './components/Fleet.jsx'
import Services from './components/Services.jsx'
import Pillars from './components/Pillars.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Fleet />
        <Services />
        <Pillars />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
