import { useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Experience from '@/components/sections/Experience'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Education from '@/components/sections/Education'
import Contact from '@/components/sections/Contact'

function App() {
  // An inbound #section link (arriving from the Homebowls case study, say) is
  // resolved by the browser before React has rendered the sections, so it lands
  // at the top. Re-apply it once the layout has settled.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const scroll = () => document.getElementById(id)?.scrollIntoView()
    const frame = requestAnimationFrame(scroll)
    window.addEventListener('load', scroll, { once: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('load', scroll)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
