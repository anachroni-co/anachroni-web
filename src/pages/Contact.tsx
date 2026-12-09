import React, { useState } from 'react';
import { Link } from '../components/LocalizedLink';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import emailjs from '@emailjs/browser';
import Icon from '../components/Icon';

interface FormData {
  name: string;
  email: string;
  company: string;
  role: string;
  size: string;
  useCase: string;
  tools: string;
  deployment: string;
  timeline: string;
  consent: boolean;
  website: string; // honeypot: los humanos no lo ven ni lo rellenan
}

const EMPTY: FormData = {
  name: '', email: '', company: '', role: '', size: '', useCase: '',
  tools: '', deployment: '', timeline: '', consent: false, website: ''
};

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;
  const f = t.form;
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorDetail, setErrorDetail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setErrorDetail('');
    if (formData.website) {
      // Bot: fingimos éxito sin enviar nada.
      setStatus('success');
      setFormData(EMPTY);
      return;
    }
    setIsSubmitting(true);

    // La plantilla de EmailJS solo muestra name, email, company y message:
    // los datos de cualificación van también dentro de message.
    const message = [
      `Solicitud de demo de Capibara6 (${language.toUpperCase()})`,
      '',
      `Puesto: ${formData.role}`,
      `Tamaño: ${formData.size}`,
      `Despliegue: ${formData.deployment}`,
      `Inicio: ${formData.timeline}`,
      `Herramientas: ${formData.tools || '—'}`,
      '',
      'Caso de uso:',
      formData.useCase
    ].join('\n');

    try {
      await emailjs.send(
        'service_o7tz1p2',
        'template_5igogfb',
        {
          to_email: 'info@anachroni.co',
          user_name: formData.name,
          user_email: formData.email,
          name: formData.name,
          user_mail: formData.email,
          company: formData.company,
          message,
          role: formData.role,
          company_size: formData.size,
          use_case: formData.useCase,
          tools: formData.tools,
          deployment: formData.deployment,
          timeline: formData.timeline
        },
        'zJ7nDvt98s4zz0HYu'
      );
      setStatus('success');
      setFormData(EMPTY);
    } catch (error) {
      console.error('Error sending email:', error);
      const { status: code, text } = (error ?? {}) as { status?: number; text?: string };
      setErrorDetail(code ? `${code}: ${text ?? ''}` : String(error));
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const select = (name: 'size' | 'deployment' | 'timeline', label: string, options: string[]) => (
    <div>
      <label htmlFor={name} className="label-neumorphic">{label}</label>
      <select
        id={name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required
        className="w-full input-neumorphic"
      >
        <option value="" disabled>{f.select}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <>
      <SEO
        title={t.title}
        description={t.seoDescription}
        keywords={[
          'Capibara6', 'AI agents', 'agentes de IA', 'demo',
          'automation', 'CRM', 'WhatsApp', 'on-premise AI'
        ]}
        lang={language}
      />
      <div className="min-h-screen px-6 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-6 text-4xl font-light md:text-5xl">{t.title}</h1>
            <p className="max-w-3xl mb-12 text-xl text-gray-300">{t.subtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid gap-10 p-8 border md:grid-cols-2 bg-gradient-to-br from-purple-900/30 to-purple-800/10 rounded-xl backdrop-blur-sm border-purple-500/20"
          >
            <div>
              <h2 className="mb-4 text-2xl font-light">{t.whoTitle}</h2>
              <ul className="mb-10 space-y-4">
                {t.whoPoints.map(point => (
                  <li key={point} className="flex items-start gap-3">
                    <Icon name="✓" size="sm" className="mt-0.5" />
                    <p className="text-gray-200">{point}</p>
                  </li>
                ))}
              </ul>

              <h2 className="mb-4 text-2xl font-light">{t.includesTitle}</h2>
              <ul className="space-y-4">
                {t.includes.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 text-purple-300" aria-hidden="true">→</span>
                    <p className="text-gray-200">{item}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-gray-300">
                {t.otherContact}{' '}
                <a href="mailto:info@anachroni.co" className="underline hover:text-white">info@anachroni.co</a>.
              </p>
            </div>

            <div id="formulario" className="scroll-mt-28">
              <h2 className="mb-4 text-2xl font-light">{f.title}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label-neumorphic">{f.name}</label>
                    <input type="text" id="name" name="name" autoComplete="name"
                      value={formData.name} onChange={handleChange} required
                      className="w-full input-neumorphic" />
                  </div>
                  <div>
                    <label htmlFor="email" className="label-neumorphic">{f.email}</label>
                    <input type="email" id="email" name="email" autoComplete="email"
                      value={formData.email} onChange={handleChange} required
                      className="w-full input-neumorphic" />
                  </div>
                  <div>
                    <label htmlFor="company" className="label-neumorphic">{f.company}</label>
                    <input type="text" id="company" name="company" autoComplete="organization"
                      value={formData.company} onChange={handleChange} required
                      className="w-full input-neumorphic" />
                  </div>
                  <div>
                    <label htmlFor="role" className="label-neumorphic">{f.role}</label>
                    <input type="text" id="role" name="role" autoComplete="organization-title"
                      value={formData.role} onChange={handleChange} required
                      className="w-full input-neumorphic" />
                  </div>
                </div>

                {select('size', f.size, f.sizes)}

                <div>
                  <label htmlFor="useCase" className="label-neumorphic">{f.useCase}</label>
                  <textarea id="useCase" name="useCase" rows={4} minLength={20}
                    placeholder={f.useCasePlaceholder}
                    value={formData.useCase} onChange={handleChange} required
                    className="w-full input-neumorphic" />
                </div>

                <div>
                  <label htmlFor="tools" className="label-neumorphic">{f.tools}</label>
                  <input type="text" id="tools" name="tools" placeholder={f.toolsPlaceholder}
                    value={formData.tools} onChange={handleChange}
                    className="w-full input-neumorphic" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {select('deployment', f.deployment, f.deployments)}
                  {select('timeline', f.timeline, f.timelines)}
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off"
                    value={formData.website} onChange={handleChange} />
                </div>

                <label className="flex items-start gap-3 text-sm text-gray-300">
                  <input type="checkbox" name="consent" checked={formData.consent}
                    onChange={handleChange} required className="mt-1" />
                  <span>
                    {f.consent}{' '}
                    <Link to="/legal/privacy" className="underline hover:text-white">
                      {translations[language].footer.privacyPolicy}
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-lg btn-neumorphic disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? f.sending : f.submit}
                </button>
                {status === 'success' && (
                  <div className="text-center alert-neumorphic-success" role="status">{f.success}</div>
                )}
                {status === 'error' && (
                  <div className="text-center alert-neumorphic-error" role="alert">
                    {f.error}
                    {errorDetail && <p className="mt-2 text-xs opacity-70">{errorDetail}</p>}
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
