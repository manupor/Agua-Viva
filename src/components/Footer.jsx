import React from 'react'
import { Droplets, Mail, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { label: t('Home', 'Inicio'),         href: '#inicio' },
    { label: t('Services', 'Servicios'),  href: '#servicios' },
    { label: t('About Us', 'Quiénes Somos'), href: '#nosotros' },
    { label: t('Leadership', 'Liderazgo'), href: '#liderazgo' },
    { label: t('Get Involved', 'Únete'),  href: '#unete' },
    { label: t('Give', 'Ofrenda'),        href: '#ofrenda', highlight: true },
    { label: t('Contact', 'Contacto'),    href: '#contacto' },
  ]

  const handleLink = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-agua to-primary-600 rounded-full flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-sm">Agua Viva</p>
                <p className="text-agua-light text-xs tracking-widest uppercase">{t('Community', 'Comunidad')}</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              {t(
                'A Christian church in Horquetas de Sarapiquí, Costa Rica, committed to sharing the gospel and serving our community.',
                'Una iglesia cristiana en Horquetas de Sarapiquí, Costa Rica, comprometida con compartir el evangelio y servir a nuestra comunidad.'
              )}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-agua-light mb-5">
              {t('Navigation', 'Navegación')}
            </p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleLink(e, l.href)}
                    className={`text-sm transition-colors ${l.highlight ? 'text-gold font-semibold hover:text-gold-light' : 'text-white/60 hover:text-agua-light'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-agua-light mb-5">
              {t('Service Times', 'Horarios')}
            </p>
            <ul className="space-y-3">
              {[
                { day: t('Saturdays', 'Sábados'),      time: t('4:30 PM — Worship Service', '4:30 pm — Servicio General') },
                { day: t('2nd Sat.', '2do Sáb.'),       time: t('3:00 PM — Youth Group', '3:00 pm — Grupo Jóvenes') },
                { day: t('Tuesdays', 'Martes'),          time: t('8:00 PM — Men\'s Group', '8:00 pm — Remanente Hombres') },
                { day: t('Last Sat.', 'Último Sáb.'),   time: t('3:00 PM — Women\'s Group', '3:00 pm — Auténticas Mujeres') },
              ].map((s) => (
                <li key={s.day} className="flex gap-2 text-sm">
                  <span className="text-agua font-medium w-20 flex-shrink-0">{s.day}</span>
                  <span className="text-white/60">{s.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2 text-sm text-white/60">
              <Mail className="w-4 h-4 text-agua-light" />
              <a
                href="mailto:iglecomunidadaguaviva@gmail.com"
                className="hover:text-agua-light transition-colors"
              >
                iglecomunidadaguaviva@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-sm">
          <p>{t('© 2025 Living Water Community Church. All rights reserved.', '© 2025 Iglesia Comunidad Agua Viva. Todos los derechos reservados.')}</p>
          <p className="flex items-center gap-1.5">
            {t('Made with', 'Hecho con')} <Heart className="w-3.5 h-3.5 text-red-400" /> {t('in Costa Rica', 'en Costa Rica')}
          </p>
        </div>
      </div>
    </footer>
  )
}
