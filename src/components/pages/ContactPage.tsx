'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface ContactPageProps {
  locale: 'pt' | 'en';
}

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters' }),
  message: z.string().min(20, { message: 'Message must be at least 20 characters' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

const directContacts = [
  {
    type: 'email',
    label: { pt: 'E-mail', en: 'Email' },
    value: 'heberth.silva@live.com',
    href: 'mailto:heberth.silva@live.com',
    icon: Mail,
    ariaLabel: 'Send Email',
  },
  {
    type: 'phone',
    label: { pt: 'WhatsApp', en: 'WhatsApp' },
    value: '+55 (31) 9 9788-7263',
    href: 'https://wa.me/5531997887263',
    icon: Phone,
    ariaLabel: 'WhatsApp',
  },
  {
    type: 'location',
    label: { pt: 'Localização', en: 'Location' },
    value: 'Belo Horizonte, MG - Brasil',
    href: '#',
    icon: MapPin,
    ariaLabel: 'Location',
  },
  {
    type: 'linkedin',
    label: { pt: 'LinkedIn', en: 'LinkedIn' },
    value: 'linkedin.com/in/heberthsilva',
    href: 'https://linkedin.com/in/heberthsilva',
    icon: Linkedin,
    ariaLabel: 'LinkedIn Profile',
  },
  {
    type: 'github',
    label: { pt: 'GitHub', en: 'GitHub' },
    value: 'github.com/heberthsilva',
    href: 'https://github.com/heberthsilva',
    icon: Github,
    ariaLabel: 'GitHub Profile',
  },
];

export default function ContactPage({ locale }: ContactPageProps) {
  const t = useTranslations('contact');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('loading');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, this would call a Cloudflare Worker or EmailJS
    console.log('Form submitted:', data);

    setSubmitStatus('success');
    reset();

    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  return (
    <div className="min-h-screen pt-16">
      <section
        className="from-primary/5 bg-gradient-to-b to-transparent py-16 lg:py-24"
        aria-labelledby="contact-hero-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1
              id="contact-hero-heading"
              className="text-foreground mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {t('hero.title')}
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed sm:text-xl">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="contact-content-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="space-y-8">
                <div>
                  <h2
                    id="contact-content-heading"
                    className="text-foreground mb-4 text-2xl font-bold sm:text-3xl"
                  >
                    {t('directContact.title')}
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    {locale === 'pt'
                      ? 'Prefere um contato direto? Estou disponível nos canais abaixo:'
                      : "Prefer direct contact? I'm available on the channels below:"}
                  </p>

                  <div className="space-y-4" role="list">
                    {directContacts.map((contact) => (
                      <a
                        key={contact.type}
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="border-border bg-card hover:border-primary/50 group flex items-center gap-4 rounded-xl border p-4 transition-all duration-300 hover:shadow-lg"
                        role="listitem"
                        aria-label={contact.ariaLabel}
                      >
                        <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground rounded-lg p-3 transition-colors">
                          <contact.icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-muted-foreground mb-1 block text-sm font-medium">
                            {contact.label[locale]}
                          </span>
                          <span className="text-foreground group-hover:text-primary block truncate transition-colors">
                            {contact.value}
                          </span>
                        </div>
                        {contact.href.startsWith('http') && (
                          <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
                            →
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-border border-t pt-8">
                  <h3 className="text-foreground mb-4 text-xl font-semibold">
                    {t('availability.title')}
                  </h3>
                  <div className="space-y-3">
                    <div className="bg-card border-border flex items-center gap-3 rounded-lg border p-3">
                      <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
                      <span className="text-foreground font-medium">
                        {t('availability.status')}
                      </span>
                    </div>
                    {t('availability.details').map((detail, index) => (
                      <div key={index} className="text-muted-foreground flex items-center gap-3">
                        <span
                          className="bg-primary/50 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </div>
                    ))}
                    <div className="text-muted-foreground border-border flex items-center gap-3 border-t pt-3">
                      <MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span>{t('availability.location')}</span>
                    </div>
                    <div className="text-muted-foreground flex items-center gap-3">
                      <span className="h-5 w-5 flex-shrink-0" aria-hidden="true">
                        🕐
                      </span>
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
              <div className="bg-card border-border rounded-2xl border p-6 lg:p-8">
                <h3 className="text-foreground mb-6 text-2xl font-bold">{t('form.title')}</h3>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 flex items-center gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-green-500"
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
                    className="mb-6 flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-500"
                    role="alert"
                  >
                    <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span>{t('form.error')}</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="name"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {t('labels.name')}{' '}
                      <span className="text-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      {...register('name')}
                      id="name"
                      type="text"
                      autoComplete="name"
                      className={`bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-primary w-full rounded-lg border px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:outline-none ${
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
                    <label
                      htmlFor="email"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {t('labels.email')}{' '}
                      <span className="text-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      {...register('email')}
                      id="email"
                      type="email"
                      autoComplete="email"
                      className={`bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-primary w-full rounded-lg border px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:outline-none ${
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
                    <label
                      htmlFor="subject"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {t('labels.subject')}{' '}
                      <span className="text-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      {...register('subject')}
                      id="subject"
                      type="text"
                      className={`bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-primary w-full rounded-lg border px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:outline-none ${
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
                    <label
                      htmlFor="message"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {t('labels.message')}{' '}
                      <span className="text-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      {...register('message')}
                      id="message"
                      rows={5}
                      className={`bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-primary min-h-[120px] w-full resize-y rounded-lg border px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:outline-none ${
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
                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary focus:ring-offset-background flex w-full items-center justify-center gap-2 rounded-lg px-6 py-4 text-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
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

                  <p className="text-muted-foreground/60 text-center text-xs">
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
  );
}
