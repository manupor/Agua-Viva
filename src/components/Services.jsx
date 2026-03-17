import React from 'react'
import { Users, Heart, BookOpen, Star } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

export default function Services() {
  const { t } = useLanguage()

  const services = [
    {
      icon: BookOpen,
      color: 'from-agua to-primary-600',
      badge: t('Saturdays', 'Sábados'),
      title: t('Worship Service', 'Servicio de Adoración'),
      time: t('4:30 PM — every Saturday', '4:30 pm — cada sábado'),
      description: t(
        'Every Saturday at 4:30 PM, join us for a time of worship, biblical teaching, and genuine community. We gather to seek God\'s presence together, learn from His Word, and strengthen one another in faith. A welcoming, family-friendly space with uplifting music and messages that speak to real life.',
        'Un tiempo de adoración, enseñanza bíblica y comunidad. Nos reunimos para buscar la presencia de Dios, aprender de Su Palabra y fortalecernos mutuamente en la fe. Un espacio abierto a toda la familia, con música edificante y un mensaje relevante para tu vida.'
      ),
    },
    {
      icon: Star,
      color: 'from-gold to-gold-dark',
      badge: t('2nd Saturday', '2do Sábado'),
      title: t('Youth Group', 'Grupo de Jóvenes'),
      time: t('3:00 PM — 2nd Saturday of the month', '3:00 pm — 2do sábado del mes'),
      description: t(
        'A space designed for young people to connect with God and with one another. We share worship, relevant Bible teaching, and time to talk, make friends, and grow together in faith. A joyful, safe, and authentic environment where you can be yourself and discover God\'s purpose for your life.',
        'Un espacio diseñado para que los jóvenes se conecten con Dios y entre sí. Cada sábado compartimos adoración, enseñanza bíblica relevante para sus vidas, y momentos para conversar, hacer amigos y crecer juntos en la fe.'
      ),
    },
    {
      icon: Users,
      color: 'from-primary-700 to-primary-900',
      badge: t('Tuesdays', 'Martes'),
      title: t('Remanente — Men\'s Group', 'Remanente — Grupo de Hombres'),
      time: t('8:00 PM — every Tuesday', '8:00 pm — cada martes'),
      description: t(
        'A brotherhood for men who want to grow together in faith and live out the new life we have in Christ. We share God\'s Word, encourage one another, and pursue strength as leaders in our families, church, and community. Real brotherhood, real accountability, real transformation.',
        'Un espacio para hombres que desean crecer juntos en la fe y aprender a vivir la nueva vida que tenemos en Cristo. En cada reunión compartimos la Palabra de Dios, nos animamos mutuamente y buscamos ser fortalecidos como líderes.'
      ),
    },
    {
      icon: Heart,
      color: 'from-pink-500 to-rose-600',
      badge: t('Last Saturday', 'Último Sábado'),
      title: t('Auténticas — Women\'s Group', 'Auténticas — Grupo de Mujeres'),
      time: t('3:00 PM — last Saturday of the month', '3:00 pm — último sábado del mes'),
      description: t(
        'Auténticas is a women\'s group that gathers once a month to grow in Christ, build genuine friendships, and discover their true identity and purpose in Him.',
        'Auténticas es un grupo de mujeres que se reúne una vez al mes para crecer en Cristo, construir amistades genuinas y descubrir su verdadero propósito en Él.'
      ),
    },
  ]

  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="section-label mb-3">{t('Service Times', 'Horarios')}</p>
          <h2 className="section-title mb-5">{t('Our Gatherings', 'Nuestros Servicios')}</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            {t('Find the community that fits you. Everyone is welcome, just as you are.', 'Encuentra el espacio que se adapta a ti. Todos son bienvenidos, tal como eres.')}
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <AnimatedSection key={s.title} delay={i * 100} direction="up">
              <div
                className="card group flex flex-col h-full"
              >
                <div className={`bg-gradient-to-br ${s.color} p-6`}>
                  <span className="inline-block bg-white/20 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
                    {s.badge}
                  </span>
                  <Icon className="w-8 h-8 text-white mb-3" />
                  <h3 className="text-white font-bold text-lg leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-white/75 text-sm mt-1">{s.time}</p>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
              </AnimatedSection>
            )
          })}
        </div>

        <AnimatedSection delay={100}>
        <div className="mt-14 bg-gradient-to-r from-primary-800 to-agua-dark rounded-3xl p-8 md:p-12 text-center text-white">
          <p className="text-agua-light text-sm font-semibold tracking-widest uppercase mb-3">
            {t('First time?', '¿Primera vez?')}
          </p>
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            {t('We\'ll see you this Saturday', 'Te esperamos este sábado')}
          </h3>
          <p className="text-white/70 max-w-lg mx-auto mb-7">
            {t('Come as you are. Our doors are open for you and your family. No preparation needed — just show up.', 'Ven como eres. Nuestras puertas están abiertas para ti y tu familia. No necesitas prepararte, solo llegar.')}
          </p>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
          >
            {t('Plan Your Visit', 'Planifica tu visita')}
          </a>
        </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
