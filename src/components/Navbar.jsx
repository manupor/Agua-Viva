import React, { useState, useEffect } from 'react'
import { Menu, X, Droplets, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggle, t } = useLanguage()

  const links = [
    { label: t('Home', 'Inicio'),         href: '#inicio' },
    { label: t('Services', 'Servicios'),  href: '#servicios' },
    { label: t('About Us', 'Quiénes Somos'), href: '#nosotros' },
    { label: t('Leadership', 'Liderazgo'), href: '#liderazgo' },
    { label: t('Get Involved', 'Únete'),  href: '#unete' },
    { label: t('Contact', 'Contacto'),    href: '#contacto' },
  ]

  const ofrendaLink = { label: t('❤️ Give', '❤️ Ofrenda'), href: '#ofrenda' }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#inicio"
          onClick={(e) => handleLink(e, '#inicio')}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-agua to-primary-700 rounded-full flex items-center justify-center shadow-md">
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <span
              className={`block text-sm font-bold tracking-wide transition-colors ${
                scrolled ? 'text-primary-900' : 'text-white'
              }`}
            >
              Agua Viva
            </span>
            <span
              className={`block text-xs tracking-widest uppercase transition-colors ${
                scrolled ? 'text-agua-dark' : 'text-agua-light'
              }`}
            >
              {t('Community', 'Comunidad')}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleLink(e, l.href)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-agua/10 hover:text-agua-dark ${
                scrolled ? 'text-gray-700' : 'text-white/90 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={ofrendaLink.href}
            onClick={(e) => handleLink(e, ofrendaLink.href)}
            className="ml-1 px-4 py-2 bg-gradient-to-r from-gold to-yellow-400 text-primary-900 text-sm font-bold rounded-full shadow hover:shadow-gold/40 hover:scale-105 transition-all duration-200"
          >
            {ofrendaLink.label}
          </a>
          <a
            href="#contacto"
            onClick={(e) => handleLink(e, '#contacto')}
            className="ml-2 px-5 py-2 bg-agua text-white text-sm font-semibold rounded-full shadow hover:bg-agua-dark transition-colors"
          >
            {t('Plan Your Visit', 'Planifica tu visita')}
          </a>
          <button
            onClick={toggle}
            className={`ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase transition-all duration-200 ${
              scrolled
                ? 'border-gray-200 text-gray-600 hover:border-agua hover:text-agua'
                : 'border-white/30 text-white/80 hover:border-white hover:text-white'
            }`}
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
        </nav>

        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? (
            <X className={scrolled ? 'text-gray-800' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-gray-800' : 'text-white'} />
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLink(e, l.href)}
                className="px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-agua/10 hover:text-agua-dark transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ofrendaLink.href}
              onClick={(e) => handleLink(e, ofrendaLink.href)}
              className="px-4 py-3 rounded-lg text-sm font-bold text-gold-dark bg-gold/10 hover:bg-gold/20 transition-colors"
            >
              {ofrendaLink.label}
            </a>
            <a
              href="#contacto"
              onClick={(e) => handleLink(e, '#contacto')}
              className="mt-2 px-5 py-3 bg-agua text-white text-sm font-semibold rounded-full text-center shadow hover:bg-agua-dark transition-colors"
            >
              {t('Plan Your Visit', 'Planifica tu visita')}
            </a>
            <button
              onClick={toggle}
              className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-agua-dark hover:bg-agua/10 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'Switch to Español' : 'Switch to English'}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
