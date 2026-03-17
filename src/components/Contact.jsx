import React, { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create mailto link with form data
    const subject = encodeURIComponent(t('Contact from website', 'Contacto desde la página web'))
    const body = encodeURIComponent(
      `${t('Name', 'Nombre')}: ${form.name}\n${t('Email', 'Correo')}: ${form.email}\n\n${t('Message', 'Mensaje')}:\n${form.message}`
    )
    const mailtoLink = `mailto:iglecomunidadaguaviva@gmail.com?subject=${subject}&body=${body}`
    
    // Open email client
    window.location.href = mailtoLink
    
    // Show success message
    setSent(true)
  }

  return (
    <section id="contacto" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="section-label mb-3">{t('Contact', 'Contacto')}</p>
          <h2 className="section-title mb-5">{t("We're Here for You", 'Estamos aquí para ti')}</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            {t('Got questions? Want to plan your first visit? Reach out — we\'d love to connect.', '¿Tienes preguntas? ¿Quieres planificar tu primera visita? Escríbenos y con gusto te respondemos.')}
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10">
          <AnimatedSection direction="right" className="lg:col-span-2 space-y-6">
            {[
              {
                icon: MapPin,
                title: t('Location', 'Ubicación'),
                lines: ['Horquetas de Sarapiquí', 'Costa Rica'],
              },
              {
                icon: Clock,
                title: t('Service Times', 'Horarios de Servicio'),
                lines: [
                  t('Saturdays 4:30 PM — Worship Service', 'Sábados 4:30 pm — Servicio General'),
                  t('2nd Sat. 3:00 PM — Youth Group', '2do Sáb. 3:00 pm — Jóvenes'),
                  t('Tuesdays 8:00 PM — Men\'s Group', 'Martes 8:00 pm — Hombres'),
                  t('Last Sat. 3:00 PM — Women\'s Group', 'Último Sáb. 3:00 pm — Mujeres'),
                ],
              },
              {
                icon: Mail,
                title: t('Email', 'Correo Electrónico'),
                lines: ['iglecomunidadaguaviva@gmail.com'],
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="w-11 h-11 bg-gradient-to-br from-agua to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-primary-900 font-semibold text-sm mb-1">
                      {item.title}
                    </p>
                    {item.lines.map((l) => (
                      <p key={l} className="text-gray-500 text-sm">
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
              )
            })}

            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100">
              <iframe
                title="Ubicación Agua Viva"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15657.6!2d-84.05!3d10.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0a7c9c9c9c9c9%3A0x0!2sHorquetas+de+Sarapiqu%C3%AD!5e0!3m2!1ses!2scr!4v1"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150} direction="left" className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-5" />
                  <h3 className="text-2xl font-bold text-primary-900 mb-2">
                    {t('Message Sent!', '¡Mensaje enviado!')}
                  </h3>
                  <p className="text-gray-500 max-w-sm">
                    {t('Thank you for reaching out. We will get back to you very soon.', 'Gracias por escribirnos. Nos pondremos en contacto contigo muy pronto.')}
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}
                    className="mt-8 btn-primary"
                  >
                    {t('Send Another Message', 'Enviar otro mensaje')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary-900 mb-2">
                      {t('Plan Your Visit', 'Planifica tu visita')}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {t('Fill out the form and we will reach out before next Saturday.', 'Completa el formulario y te contactaremos antes del próximo sábado.')}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {t('Full name', 'Nombre completo')}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t('Your name', 'Tu nombre')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-agua focus:ring-2 focus:ring-agua/20 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {t('Email address', 'Correo electrónico')}
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="tu@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-agua focus:ring-2 focus:ring-agua/20 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t('How can we help you?', '¿Cómo podemos ayudarte?')}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t('Tell us how we can help or what you\'d like to know about our community...', 'Cuéntanos cómo podemos ayudarte o qué quieres saber sobre nuestra comunidad...')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-agua focus:ring-2 focus:ring-agua/20 outline-none transition-all text-sm resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send className="w-4 h-4" />
                    {t('Send Message', 'Enviar mensaje')}
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
