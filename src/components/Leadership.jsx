import React from 'react'
import { Award, Music, Church } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

export default function Leadership() {
  const { t } = useLanguage()
  return (
    <section id="liderazgo" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="section-label mb-3">{t('Leadership', 'Liderazgo')}</p>
          <h2 className="section-title mb-5">{t('Meet the Pastors', 'Conoce a los Pastores')}</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            {t('A family called to plant hope in Sarapiquí.', 'Una familia llamada a plantar esperanza en Sarapiquí.')}
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100} direction="scale">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 relative min-h-72">
                <img
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&q=80"
                  alt="Familia Álvarez"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <p className="font-bold text-lg">Warner &amp; Gaby Álvarez</p>
                  <p className="text-white/70 text-sm">{t('Founding Pastors', 'Pastores Fundadores')}</p>
                </div>
              </div>

              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-0.5 bg-agua" />
                  <span className="text-agua text-sm font-semibold tracking-widest uppercase">
                    {t('The Álvarez Family', 'Familia Álvarez')}
                  </span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {t(
                    'Warner and Gaby have been married for 10 years and are parents to their son Santiago. Both with professional backgrounds — Warner in journalism and Gaby in nutrition — they have dedicated much of their lives to serving the Lord since their youth.',
                    'Warner y Gaby llevan 10 años de matrimonio y son padres de Santiago. Ambos con formación profesional —Warner en periodismo y Gaby en nutrición—, han dedicado gran parte de sus vidas al servicio del Señor desde su juventud.'
                  )}
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    {
                      icon: Music,
                      label: { en: 'Worship Ministry', es: 'Ministerio de Adoración' },
                      desc: { en: '20+ years of experience; worship pastor at DC Church, Vibrant Life Church, and The Crossing Church.', es: '+20 años de experiencia; pastor de adoración en DC Church, Vibrant Life Church y The Crossing Church.' },
                    },
                    {
                      icon: Church,
                      label: { en: 'Church Planting', es: 'Plantación de Iglesia' },
                      desc: { en: 'Completed his pastoral and church planting residency at The Church of Eleven22 in Jacksonville, Florida.', es: 'Residencia pastoral en The Church of Eleven22, Jacksonville, Florida.' },
                    },
                    {
                      icon: Award,
                      label: { en: 'Called Back to Costa Rica', es: 'Llamado a Costa Rica' },
                      desc: { en: 'Returned with the vision of planting Living Water Community in Horquetas de Sarapiquí.', es: 'Regresaron con la visión de plantar Comunidad Agua Viva en Horquetas de Sarapiquí.' },
                    },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label.en || item.label} className="flex gap-3">
                        <div className="w-9 h-9 bg-agua/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-agua-dark" />
                        </div>
                        <div>
                          <p className="text-primary-900 font-semibold text-sm">
                            {t(item.label.en, item.label.es)}
                          </p>
                          <p className="text-gray-500 text-sm">{t(item.desc.en, item.desc.es)}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <blockquote className="border-l-4 border-agua pl-4 italic text-gray-500 text-sm">
                  {t(
                    '"With a deep sense of calling, we returned to Costa Rica with the vision of planting a gospel-centered church that brings hope and spiritual transformation to our community."',
                    '"Con un profundo sentido de llamado, regresamos a Costa Rica con la visión de plantar una iglesia centrada en el evangelio que traiga esperanza y transformación espiritual."'
                  )}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
