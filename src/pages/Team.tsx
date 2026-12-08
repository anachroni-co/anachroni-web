import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp } from '../components/ui';
import Icon from '../components/Icon';

const founders = [
  { name: 'Marco Durán Cabobianco', photo: '/images/team/marco-duran-cabobianco.webp', linkedin: 'https://www.linkedin.com/in/marco-duran-ai/' },
  { name: 'Alexia Ruíz Aleman', photo: '/images/team/alexia-ruiz-aleman.webp', linkedin: 'https://www.linkedin.com/in/ruiz-aleman/' }
];

const achievementIcons: Record<string, string> = {
  'google-logo.png': '🚀',
  'enisa-logo.png': '💡',
  'xunta-logo.png': '🏛️',
  'spanish-government-logo.png': '🇪🇸'
};

const Team = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <SEO
        title={t.team.title}
        description={t.team.subtitle}
        keywords={['Anachroni', 'Founders', 'Marco Durán Cabobianco', 'Alexia Ruíz Aleman', 'Spanish AI Startup', 'Deep Tech', 'Galicia']}
        lang={language}
      />
      <div className="min-h-screen px-6 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="flex items-center gap-3 mb-6 text-4xl font-light md:text-5xl">
              {t.team.title}
            </h1>
            <p className="max-w-3xl mb-16 text-xl text-gray-300">{t.team.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()} className="mb-24">
            <h2 className="mb-8 text-3xl font-light">{t.team.foundersTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {founders.map(f => (
                <div key={f.name} className={`${card} flex items-center gap-6`}>
                  <img
                    src={f.photo}
                    alt={f.name}
                    width={80}
                    height={80}
                    decoding="async"
                    className="flex-shrink-0 object-cover w-20 h-20 rounded-full ring-2 ring-purple-500/40"
                  />
                  <div>
                    <h3 className="mb-1 text-2xl font-light">{f.name}</h3>
                    <p className="mb-3 text-purple-300">{t.team.founderRole}</p>
                    <a
                      href={f.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
                      aria-label={`LinkedIn — ${f.name}`}
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                      </svg>
                      LinkedIn
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mb-16">
            <h2 className="mb-8 text-3xl font-light">{t.team.backingTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {t.team.achievements.map((achievement, index) => (
                <motion.div key={achievement.title} {...fadeUp(index * 0.05)} className={card}>
                  <div className="flex items-start gap-4">
                    <Icon name={achievementIcons[achievement.icon] ?? '✨'} />
                    <div>
                      <h3 className="mb-2 text-xl font-light">{achievement.title}</h3>
                      <p className="text-gray-300">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.div {...fadeUp()} className="max-w-2xl mx-auto mt-24 text-center">
            <p className="text-xl italic text-gray-300">{t.team.mission}</p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Team;
