'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, Linkedin, Github, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

interface ContactPageProps {
  locale: 'pt' | 'en'
}

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters' }),
  message: z.string().min(20, { message: 'Message must be at least 20 characters' })
})

type ContactFormData = z.infer<typeof contactSchema>

const directContacts = [
  {
    type: 'email',
    label: { pt: 'E-mail', en: 'Email' },
    value: 'heberth.silva@live.com',
    href: 'mailto:heberth.silva@live.com',
    icon: Mail,
    ariaLabel: 'Send Email'
  },
  {
    type: 'phone',
    label: { pt: 'WhatsApp', en: 'WhatsApp' },
    value: '+55 (31) 9 9788-7263',
    href: 'https://wa.me/5531997887263',
    icon: Phone,
    ariaLabel: 'WhatsApp'
  },
  {
    type: 'location',
    label: { pt: 'Localização', en: 'Location' },
    value: 'Belo Horizonte, MG - Brasil',
    href: '#',
    icon: MapPin,
    ariaLabel: 'Location'
  },
  {
    type: 'linkedin',
    label: { pt: 'LinkedIn', en: 'LinkedIn' },
    value: 'linkedin.com/in/heberthsilva',
    href: 'https://linkedin.com/in/heberthsilva',
    icon: Linkedin,
    ariaLabel: 'LinkedIn Profile'
  },
  {
    type: 'github',
    label: { pt: 'GitHub', en: 'GitHub' },
    value: 'github.com/heberthsilva',
    href: 'https://github.com/heberthsilva',
    icon: Github,
    ariaLabel: 'GitHub Profile'
  }
]

export default function ContactPage({ locale }: ContactPageProps) {
  const t = useTranslations('contact')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('loading')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // In production, this would call a Cloudflare Worker or EmailJS
    console.log('Form submitted:', data)
    
    setSubmitStatus('success')
    reset()
    
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-transparent" aria-labelledby="contact-hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 id="contact-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="contact-content-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="space-y-8">
                <div>
                  <h2 id="contact-content-heading" className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    {t('directContact.title')}
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    {locale === 'pt'
                      ? 'Prefere um contato direto? Estou disponível nos canais abaixo:'
                      : 'Prefer direct contact? I\'m available on the channels below:'}
                  </p>

                  <div className="space-y-4" role="list">
                    {directContacts.map((contact) => (
                      <a
                        key={contact.type}
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                        role="listitem"
                        aria-label={contact.ariaLabel}
                      >
                        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <contact.icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-muted-foreground block mb-1">
                            {contact.label[locale]}
                          </span>
                          <span className="text-foreground group-hover:text-primary transition-colors truncate block">
                            {contact.value}
                          </span>
                        </div>
                        {contact.href.startsWith('http') && (
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                            →
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {t('availability.title')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                      <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
                      <span className="font-medium text-foreground">{t('availability.status')}</span>
                    </div>
                    {t('availability.details').map((detail, index) => (
                      <div key={index} className="flex items-center gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 flex-shrink-0" aria-hidden="true" />
                        <span>{detail}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-3 text-muted-foreground pt-3 border-t border-border">
                      <MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span>{t('availability.location')}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <span className="w-5 h-5 flex-shrink-0" aria-hidden="true">🕐</span>
                      <span>{t('availability.timezone')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            >
              <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  {t('form.title')}
                </h3>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500 flex items-center gap-3"
                    role="alert"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span>{t('form.success')}</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 flex items-center gap-3"
                    role="alert"
                  >
                    <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span>{t('form.error')}</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      {t('labels.name')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      {...register('name')}
                      id="name"
                      type="text"
                      autoComplete="name"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.name ? 'border-red-500' : 'border-border hover:border-primary/50'
                      }`}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      {t('labels.email')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      {...register('email')}
                      id="email"
                      type="email"
                      autoComplete="email"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.email ? 'border-red-500' : 'border-border hover:border-primary/50'
                      }`}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      {t('labels.subject')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      {...register('subject')}
                      id="subject"
                      type="text"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.subject ? 'border-red-500' : 'border-border hover:border-primary/50'
                      }`}
                      aria-invalid={errors.subject ? 'true' : 'false'}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-1 text-sm text-red-500" role="alert">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      {t('labels.message')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      {...register('message')}
                      id="message"
                      rows={5}
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-y min-h-[120px] ${
                        errors.message ? 'border-red-500' : 'border-border hover:border-primary/50'
                      }`}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-sm text-red-500" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === 'loading'}
                    className="w-full px-6 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {submitStatus === 'loading' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        {t('buttons.loading')}
                      </>
                    ) : (
                      <>
                        {t('buttons.sendMessage')}
                        <Send className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted-foreground/60 text-center">
                    {locale === 'pt'
                      ? 'Ao enviar, você concorda com o processamento dos seus dados conforme nossa política de privacidade.'
                      : 'By submitting, you agree to the processing of your data per our privacy policy.'}
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}