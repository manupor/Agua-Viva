import React from 'react'
import { Target, Compass, Shield, Globe } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  const pillars = [
    {
      icon: Target,
      title: t('Our Mission', 'Nuestra Misión'),
      text: t(
        'We are a community for everyone who wants to know Jesus in a real, personal way — and follow Him into every area of life.',
        'Somos una comunidad para todos aquellos que desean conocer a Jesús de una manera real y seguirlo en cada área de sus vidas.'
      ),
    },
    {
      icon: Compass,
      title: t('Our Vision', 'Nuestra Visión'),
      text: t(
        'To see the community of Horquetas transformed by the power of the gospel — one family at a time, one life at a time.',
        'Ver a la comunidad de Horquetas transformada por el poder del evangelio, una familia a la vez, una vida a la vez.'
      ),
    },
    {
      icon: Shield,
      title: t('Our Values', 'Nuestros Valores'),
      text: t(
        'We love God and one another. We are grounded in Scripture. We are genuine: we worship and serve God as a way of life, with everything we have.',
        'Amamos a Dios y a los demás. Estamos fundamentados en las Escrituras. Somos genuinos: adoramos y servimos a Dios como un estilo de vida.'
      ),
    },
    {
      icon: Globe,
      title: t('Our Beliefs', 'Nuestras Creencias'),
      text: t(
        'Scripture is our foundation — our guide for faith and life. We believe in the teachings of Jesus Christ and the transforming power of faith, creating a space where every person is valued.',
        'Nuestra base es lo que dice la Biblia, nuestro manual de fe y conducta. Creemos en las enseñanzas de Jesucristo y en el poder transformador de la fe.'
      ),
    },
  ]

  return (
    <section id="nosotros" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
          <div>
            <p className="section-label mb-3">{t('Who We Are', 'Quiénes Somos')}</p>
            <h2 className="section-title mb-6">
              {t('What Makes Us ', 'Lo que nos hace ser ')}
              <span className="text-agua">{t('Living Water', 'Agua Viva')}</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t(
                'Living Water Community is a Christian church in the heart of Horquetas de Sarapiquí, Costa Rica. We are a family united by God\'s love, committed to sharing the gospel and serving our community with compassion.',
                'Comunidad Agua Viva es una iglesia cristiana en el corazón de Horquetas de Sarapiquí, Costa Rica. Somos una familia unida por el amor de Dios, comprometida con compartir el evangelio y servir a nuestra comunidad.'
              )}
            </p>
            <p className="text-gray-500 leading-relaxed">
              {t(
                'We gather every Saturday to worship together, learn from the Bible, and grow in faith. We believe every person has a place here — regardless of background or circumstances.',
                'Nos reunimos cada sábado para adorar juntos, aprender de la Biblia y crecer en fe. Creemos que cada persona tiene un lugar aquí, sin importar su origen o circunstancias.'
              )}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {t(
                ['Family', 'Authenticity', 'Living Faith', 'Community', 'Service'],
                ['Familia', 'Autenticidad', 'Fe Viva', 'Comunidad', 'Servicio']
              ).map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-agua/10 text-agua-dark text-sm font-medium px-4 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={100}>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1609234656388-0ff363383899?w=800&q=80"
                alt="Comunidad Agua Viva"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-agua to-primary-700 text-white p-6 rounded-2xl shadow-xl max-w-xs">
              <p className="text-3xl font-bold">{t('Sat. 4:30 PM', 'Sab. 4:30pm')}</p>
              <p className="text-white/80 text-sm mt-1">{t('Weekly worship service', 'Servicio semanal de adoración')}</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-white border border-gray-100 shadow-lg rounded-2xl px-5 py-4">
              <p className="text-primary-900 font-bold text-sm">Horquetas</p>
              <p className="text-gray-500 text-xs">Sarapiquí, Costa Rica</p>
            </div>
          </div>
          </AnimatedSection>
        </div>

        <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <AnimatedSection key={p.title} delay={i * 100} direction="up">
              <div
                className="group p-6 rounded-2xl border border-gray-100 hover:border-agua/30 hover:bg-agua/5 transition-all duration-300 h-full"
              >
                <div className="w-11 h-11 bg-gradient-to-br from-agua to-primary-700 rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-primary-900 font-bold mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.text}</p>
              </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
