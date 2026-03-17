import React from 'react'
import { Heart, Droplets, Users, Music, BookOpen, Mail } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

const DONORBOX_CAMPAIGN = 'living-waters-church-plant'
const CONTACT_EMAIL = 'iglecomunidadaguaviva@gmail.com'

export default function Offerings() {
  const { t } = useLanguage()

  const destinations = [
    { icon: Music,    label: t('Evangelism', 'Evangelismo'),           desc: t('Reaching people with the gospel of Jesus Christ', 'Alcanzar personas con el evangelio de Jesucristo') },
    { icon: BookOpen, label: t('Discipleship', 'Discipulado'),         desc: t('Equipping new believers through biblical teaching', 'Equipar nuevos creyentes mediante enseñanza bíblica') },
    { icon: Droplets, label: t('Community Outreach', 'Alcance Comunitario'), desc: t('Serving families with practical compassion in Sarapiquí', 'Servir familias con compasión práctica en Sarapiquí') },
    { icon: Users,    label: t('Local Leaders', 'Líderes Locales'),    desc: t('Raising up leaders to carry the mission forward', 'Levantar líderes que lleven la misión hacia adelante') },
  ]

  return (
    <section id="ofrenda" className="relative py-28 overflow-hidden bg-primary-900">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grain" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grain)" />
        </svg>
      </div>

      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-agua/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 text-gold-light text-xs font-bold tracking-[0.25em] uppercase px-5 py-2 rounded-full mb-6">
            <Heart className="w-3.5 h-3.5" />
            {t('Give', 'Ofrenda')}
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t('Your generosity', 'Tu generosidad')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">
              {t('transforms lives', 'transforma vidas')}
            </span>
          </h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
            {t(
              '"Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap."',
              '"Dad, y se os dará; medida buena, apretada, remecida y rebosando darán en vuestro regazo."'
            )}
          </p>
          <p className="text-gold/70 text-sm mt-2">{t('— Luke 6:38', '— Lucas 6:38')}</p>
        </AnimatedSection>

        {/* Main two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">

          {/* Mission copy */}
          <AnimatedSection direction="right" className="flex flex-col justify-center">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              {t('Why Give?', '¿Por qué dar?')}
            </p>
            <p className="text-white/80 leading-relaxed mb-4">
              {t(
                'In the heart of Horquetas de Sarapiquí, God is building something beautiful — a gospel-centered church committed to sharing the hope of Jesus with people who desperately need it.',
                'En el corazón de Horquetas de Sarapiquí, Dios está construyendo algo hermoso: una iglesia centrada en el evangelio, comprometida a compartir la esperanza de Jesús con personas que la necesitan profundamente.'
              )}
            </p>
            <p className="text-white/60 leading-relaxed mb-6">
              {t(
                'Our community is rich in culture and kindness, but faces real challenges: limited resources, high levels of poverty, and families in need of spiritual and practical support. Your faithful giving makes an eternal difference.',
                'Nuestra comunidad es rica en cultura y bondad, pero enfrenta desafíos reales: recursos limitados, niveles elevados de pobreza y familias que necesitan apoyo espiritual y práctico. Tu fidelidad al dar marca una diferencia eterna.'
              )}
            </p>
            <p className="text-white/70 italic border-l-4 border-gold/50 pl-4 text-sm leading-relaxed">
              {t(
                '"We are praying for faithful friends who will stand with us — individuals, families, and churches who see the value of investing in God\'s Kingdom work in places where resources are scarce but the spiritual hunger is great."',
                '"Estamos orando por amigos fieles que se unan a nosotros — personas, familias e iglesias que vean el valor de invertir en el Reino de Dios donde los recursos son escasos pero el hambre espiritual es grande."'
              )}
            </p>
          </AnimatedSection>

          {/* Donorbox CTA card */}
          <AnimatedSection direction="left" delay={100}>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gold-dark via-gold to-yellow-400 p-px shadow-2xl shadow-gold/30 h-full">
              <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-8 md:p-10 flex flex-col justify-between h-full min-h-72">
                <div>
                  <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
                    {t('Give Securely', 'Dona de forma segura')}
                  </p>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#008cb4] rounded-xl px-4 py-2.5 shadow-lg">
                      <span className="text-white font-black text-base tracking-wide">Donorbox</span>
                    </div>
                    <div>
                      <p className="text-white font-bold">Living Waters Church</p>
                      <p className="text-white/50 text-xs">{t('Secure donation processing', 'Procesamiento seguro de donaciones')}</p>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-8">
                    {t(
                      'Click the button to open our secure giving form. Give once or set up a recurring monthly donation. You will receive an email receipt immediately.',
                      'Haz clic en el botón para abrir el formulario de donación segura. Puedes dar una vez o configurar una donación mensual recurrente. Recibirás un recibo por correo electrónico.'
                    )}
                  </p>
                </div>
                <div>
                  <a
                    data-open={DONORBOX_CAMPAIGN}
                    href={`https://donorbox.org/${DONORBOX_CAMPAIGN}`}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-yellow-400 text-primary-900 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-gold/40 hover:scale-105 transition-all duration-300 text-base w-full sm:w-auto cursor-pointer"
                  >
                    <Heart className="w-5 h-5" />
                    {t('Give Now', 'Dar ahora')}
                  </a>
                  <p className="text-white/30 text-xs mt-3">
                    {t('You can also use the floating button on the left side of the screen.', 'También puedes usar el botón flotante a la izquierda de la pantalla.')}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Destinations grid */}
        <AnimatedSection delay={100} className="mb-12">
          <p className="text-center text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-8">
            {t('Where does your gift go?', '¿A dónde va tu ofrenda?')}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {destinations.map((d, i) => {
              const Icon = d.icon
              return (
                <AnimatedSection key={d.label} delay={i * 80} direction="up">
                  <div className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary-900" />
                    </div>
                    <p className="text-white font-semibold mb-1">{d.label}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{d.desc}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </AnimatedSection>

        {/* Footer contact */}
        <AnimatedSection delay={150} className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-8 py-5">
            <Mail className="w-4 h-4 text-agua-light flex-shrink-0" />
            <p className="text-white/50 text-sm">
              {t('Questions about your donation? Reach us at', '¿Preguntas sobre tu donación? Escríbenos a')}{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-agua-light hover:text-agua font-medium transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}
