import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const projects = [
  {
    id: 1,
    title: { en: 'Community Gathering', es: 'Reunión Comunitaria' },
    description: {
      en: 'Our church family coming together in fellowship and worship.',
      es: 'Nuestra familia de la iglesia reunida en comunión y adoración.'
    },
    image: '/0b610505-1f25-461b-bffc-457cfa663f90.JPG',
    date: '2023',
    location: 'Horquetas de Sarapiquí',
    volunteers: 45,
    hearts: 128
  },
  {
    id: 2,
    title: { en: 'Worship Service', es: 'Servicio de Adoración' },
    description: {
      en: 'A beautiful moment of worship and praise together as a community.',
      es: 'Un hermoso momento de adoración y alabanza juntos como comunidad.'
    },
    image: '/1c5c2ee9-210b-40e6-96c3-725b605f818c.jpg',
    date: '2023',
    location: 'Horquetas de Sarapiquí',
    volunteers: 32,
    hearts: 95
  },
  {
    id: 3,
    title: { en: 'Youth Ministry', es: 'Ministerio Juvenil' },
    description: {
      en: 'Our youth group growing in faith and friendship.',
      es: 'Nuestro grupo juvenil creciendo en fe y amistad.'
    },
    image: '/43546291-08b2-424c-9d54-8cd369e84eba.JPG',
    date: '2024',
    location: 'Sarapiquí',
    volunteers: 28,
    hearts: 156
  },
  {
    id: 4,
    title: { en: 'Community Event', es: 'Evento Comunitario' },
    description: {
      en: 'Celebrating together as one family in Christ.',
      es: 'Celebrando juntos como una familia en Cristo.'
    },
    image: '/480522383_543106322074747_4307430124452126148_n.jpg',
    date: '2024',
    location: 'Horquetas',
    volunteers: 67,
    hearts: 203
  },
  {
    id: 5,
    title: { en: 'Fellowship Time', es: 'Tiempo de Comunión' },
    description: {
      en: 'Building relationships and strengthening our bonds as a church family.',
      es: 'Construyendo relaciones y fortaleciendo nuestros lazos como familia de iglesia.'
    },
    image: '/5393bf66-b561-4656-a233-8f00f3b22497.JPG',
    date: '2023',
    location: 'Comunidad Agua Viva',
    volunteers: 89,
    hearts: 312
  },
  {
    id: 6,
    title: { en: 'Special Gathering', es: 'Reunión Especial' },
    description: {
      en: 'A memorable day of celebration and spiritual growth.',
      es: 'Un día memorable de celebración y crecimiento espiritual.'
    },
    image: '/956fbeed-6256-47c0-aa9a-04e4745d85e8 2.JPG',
    date: '2024',
    location: 'Sarapiquí',
    volunteers: 41,
    hearts: 178
  },
  {
    id: 7,
    title: { en: 'Worship Night', es: 'Noche de Adoración' },
    description: {
      en: 'An evening dedicated to praise and worship of our Lord.',
      es: 'Una tarde dedicada a la alabanza y adoración de nuestro Señor.'
    },
    image: '/9eed75ec-7349-462a-8c38-60bcf2b44539.JPG',
    date: '2024',
    location: 'Horquetas de Sarapiquí',
    volunteers: 55,
    hearts: 145
  },
  {
    id: 8,
    title: { en: 'Church Family', es: 'Familia de la Iglesia' },
    description: {
      en: 'United in love and faith, serving our community together.',
      es: 'Unidos en amor y fe, sirviendo juntos a nuestra comunidad.'
    },
    image: '/9fb6ebcf-09d2-49a9-9825-9adfcc904c90.JPG',
    date: '2024',
    location: 'Sarapiquí',
    volunteers: 38,
    hearts: 192
  },
  {
    id: 9,
    title: { en: 'Community Photo', es: 'Foto Comunitaria' },
    description: {
      en: 'A snapshot of our vibrant church community.',
      es: 'Una foto de nuestra vibrante comunidad de iglesia.'
    },
    image: '/PHOTO-2025-05-17-21-11-16.jpg',
    date: '2025',
    location: 'Horquetas',
    volunteers: 72,
    hearts: 234
  },
  {
    id: 10,
    title: { en: 'Special Event', es: 'Evento Especial' },
    description: {
      en: 'Celebrating milestones and achievements together.',
      es: 'Celebrando hitos y logros juntos.'
    },
    image: '/PHOTO-2025-05-19-18-54-49 2.jpg',
    date: '2025',
    location: 'Sarapiquí',
    volunteers: 64,
    hearts: 189
  },
  {
    id: 11,
    title: { en: 'Recent Gathering', es: 'Reunión Reciente' },
    description: {
      en: 'Our latest community gathering filled with joy and fellowship.',
      es: 'Nuestra última reunión comunitaria llena de alegría y comunión.'
    },
    image: '/PHOTO-2025-06-02-19-50-46 4.jpg',
    date: '2025',
    location: 'Horquetas de Sarapiquí',
    volunteers: 58,
    hearts: 267
  },
  {
    id: 12,
    title: { en: 'Faith in Action', es: 'Fe en Acción' },
    description: {
      en: 'Living out our faith through service and community.',
      es: 'Viviendo nuestra fe a través del servicio y la comunidad.'
    },
    image: '/c553f60d-335b-4958-a353-7aa222f98bcd.JPG',
    date: '2024',
    location: 'Comunidad Agua Viva',
    volunteers: 43,
    hearts: 156
  },
  {
    id: 13,
    title: { en: 'Together in Christ', es: 'Juntos en Cristo' },
    description: {
      en: 'United as one body in Christ, sharing love and hope.',
      es: 'Unidos como un cuerpo en Cristo, compartiendo amor y esperanza.'
    },
    image: '/ec7af5e0-e2cb-4fef-b2cf-c60f0a114181.JPG',
    date: '2024',
    location: 'Sarapiquí',
    volunteers: 51,
    hearts: 198
  }
]

export default function Gallery() {
  const { lang } = useLanguage()
  const t = (en, es) => (lang === 'en' ? en : es)

  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      const scrollWidth = scrollRef.current.scrollWidth / projects.length
      scrollRef.current.scrollTo({
        left: scrollWidth * currentIndex,
        behavior: 'smooth'
      })
    }
  }, [currentIndex])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section id="obras" className="py-20 bg-gradient-to-br from-primary-50 via-white to-agua-light/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-agua mb-4">
            {t('Our Impact', 'Nuestro Impacto')}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
            {t('Works of ', 'Obras de ')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-agua to-primary-700">
              {t('Faith & Love', 'Fe y Amor')}
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t(
              'Together we\'ve transformed our community through these impactful projects.',
              'Juntos hemos transformado nuestra comunidad a través de estos proyectos impactantes.'
            )}
          </p>
        </div>

        {/* Simple Auto-Scroll Gallery */}
        <div className="relative mb-16">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-hidden scroll-smooth"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 w-full md:w-[500px] lg:w-[600px]"
              >
                <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={project.image}
                    alt={t(project.title.en, project.title.es)}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-agua hover:text-white transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-agua hover:text-white transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-agua w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '13', label: t('Moments', 'Momentos') },
            { value: '20', label: t('Volunteers', 'Voluntarios') },
            { value: '200', label: t('Lives Touched', 'Vidas Tocadas') },
            { value: '3', label: t('Years of Faith', 'Años de Fe') }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-3xl md:text-4xl font-bold text-agua mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
