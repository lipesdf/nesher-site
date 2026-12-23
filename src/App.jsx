import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Fleet from './components/Fleet.jsx'
import Steps from './components/Steps.jsx'
import Quality from './components/Quality.jsx'
import History from './components/History.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Revela elementos marcados com data-reveal ao entrarem na tela.
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="skip">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Fleet />
        <Steps />
        <Quality />
        <History />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
