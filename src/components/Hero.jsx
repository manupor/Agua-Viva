import React from 'react'
import { ChevronDown, MapPin, Clock } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-agua-dark/70" />

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full wave-animation"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60 C240 100 480 20 720 60 C960 100 1200 20 1440 60 L1440 120 L0 120 Z"
            fill="white"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-agua-light text-xs font-semibold tracking-[0.25em] uppercase px-5 py-2 rounded-full mb-8">
          <MapPin className="w-3 h-3" />
          Horquetas de Sarapiquí, Costa Rica
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.1] mb-6">
          {t('A Place for the', 'Un lugar para')}{' '}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-agua-light to-gold-light">
              {t('Thirsty', 'los sedientos')}
            </span>
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-4 font-light leading-relaxed">
          {t(
            '"We love God and people, we are rooted in His Word, and we are genuine in everything we do."',
            '"Amamos a Dios y a las personas, estamos fundamentados en Su Palabra y somos genuinos en todo lo que hacemos."'
          )}
        </p>

        <p className="text-white/60 text-sm mb-10">{t('— Living Water Community', '— Comunidad Agua Viva')}</p>

        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <button
            onClick={() => scrollTo('#nosotros')}
            className="btn-primary text-base"
          >
            {t('Discover Our Story', 'Conócenos')}
          </button>
          <button
            onClick={() => scrollTo('#servicios')}
            className="btn-outline text-base"
          >
            {t('View Service Times', 'Ver horarios')}
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {[
            { label: t('Worship Service', 'Servicio General'), time: t('Saturdays 4:30 PM', 'Sábados 4:30 pm') },
            { label: t('Youth Group', 'Grupo Jóvenes'),        time: t('2nd Saturday 3:00 PM', '2do Sábado 3:00 pm') },
            { label: t("Men's Group", 'Remanente Hombres'),    time: t('Tuesdays 8:00 PM', 'Martes 8:00 pm') },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3"
            >
              <Clock className="w-4 h-4 text-agua-light flex-shrink-0" />
              <div className="text-left">
                <p className="text-white text-xs font-semibold">{s.label}</p>
                <p className="text-white/60 text-xs">{s.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollTo('#servicios')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  )
}
