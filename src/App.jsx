import React from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Leadership from './components/Leadership'
import JoinUs from './components/JoinUs'
import Offerings from './components/Offerings'
import Contact from './components/Contact'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Leadership />
        <JoinUs />
        <Offerings />
        <Contact />
      </main>
      <Footer />
    </div>
    </LanguageProvider>
  )
}
