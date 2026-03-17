import React from 'react'
import { ArrowRight, Heart, Users, BookOpen } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

export default function JoinUs() {
  const { t } = useLanguage()

  const steps = [
    {
      icon: Heart,
      step: '01',
      title: t('Come As You Are', 'Ven como eres'),
      desc: t('No dress code, no preparation needed. Just show up and be yourself — you belong here.', 'No necesitas prepararte ni vestirte diferente. Solo llega y sé tú mismo.'),
    },
    {
      icon: Users,
      step: '02',
      title: t('Connect', 'Conéctate'),
      desc: t('Find your group and start building genuine, lasting friendships within the community.', 'Encuentra tu grupo y empieza a construir amistades genuinas dentro de la comunidad.'),
    },
    {
      icon: BookOpen,
      step: '03',
      title: t('Grow in Faith', 'Crece en fe'),
      desc: t("Learn from God's Word and discover the purpose He has written for your life.", 'Aprende de la Palabra de Dios y descubre el propósito que Él tiene para tu vida.'),
    },
  ]

  return (
    <section id="unete" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
          <div>
            <p className="section-label mb-3">{t('Get Involved', 'Únete a Nosotros')}</p>
            <h2 className="section-title mb-6">
              {t("We're More Than a Church —", 'Somos más que una iglesia,')}{' '}
              <span className="text-agua">{t("We're Family", 'somos familia')}</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {t(
                "Living Water Community is a place where differences are celebrated and God's grace is lived out in every person. We are built on a foundation of respect, empathy, and a shared commitment to making a lasting positive impact.",
                'Comunidad Agua Viva es un lugar donde las diferencias se celebran y la gracia de Dios se vive en cada persona. Estamos fundados sobre los valores del respeto, la empatía y el compromiso de generar un impacto positivo.'
              )}
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              {t(
                "Whether you're new to the area, searching for a spiritual home, or simply curious about our community — you're invited. We offer programs for all ages: worship, Bible study, community service, and more.",
                'Si eres nuevo en el área, buscas un hogar espiritual o simplemente sientes curiosidad por nuestra comunidad, te invitamos a unirte a nosotros para adorar, tener compañerismo y explorar. Ofrecemos programas para todas las edades.'
              )}
            </p>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary"
            >
              {t('Get in Touch', 'Contáctanos')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          </AnimatedSection>

          <div className="space-y-6">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <AnimatedSection key={s.step} delay={i * 120} direction="left">
                <div
                  className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-agua/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-agua to-primary-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-primary-900 font-bold text-lg mb-1">
                      {s.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
