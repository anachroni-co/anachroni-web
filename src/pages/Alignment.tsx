import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';
import Icon from '../components/Icon';

const content = {
  en: {
    methodsTitle: 'How alignment is built in',
    methods: [
      ['🛡️', 'Input and output verification', 'core/verification/', 'A lightweight, Constitutional AI-inspired system scores inputs and outputs for bias and harm, assigns a safety level and can apply corrections. A middleware wraps any pipeline with these checks automatically.'],
      ['⚖️', 'Multi-objective RLAIF', 'training/alignment/', 'Reinforcement learning from AI feedback balancing helpfulness, harmlessness and honesty, plus domain-specific objectives (arXiv:2406.07295).'],
      ['❓', 'Honest uncertainty', '<uncertain>', 'When the model is not confident it marks it explicitly instead of guessing. The marker is kept in the answer and the query can be routed to a stronger model.'],
      ['🔎', 'Fact checking', '<fact_check>', 'Claims are extracted and verified, and possible contradictions are surfaced to the user. Verified corrections become training pairs.'],
      ['✅', 'Self-verification', '<verify> · <plan>', 'The model plans the task and checks its own output before continuing.'],
      ['📜', 'Open-source license compliance', 'training/safety/', 'A compliance configuration records the license terms and permitted uses of the open-source models used as experts in consensus training.']
    ],
    principlesTitle: 'Our principles',
    principles: [
      'Non-discriminatory',
      'Non-manipulative',
      'Respectful of cultural and individual differences',
      'Transparent: open source code and a public backlog'
    ],
    noteTitle: 'Current status',
    note: 'The verification system is heuristic and intentionally lightweight; it is a safety net, not a guarantee. Alignment work evolves with the rest of the research codebase.'
  },
  es: {
    methodsTitle: 'Cómo se integra el alineamiento',
    methods: [
      ['🛡️', 'Verificación de entradas y salidas', 'core/verification/', 'Un sistema ligero inspirado en Constitutional AI puntúa entradas y salidas según sesgo y daño, asigna un nivel de seguridad y puede aplicar correcciones. Un middleware añade estas comprobaciones a cualquier pipeline automáticamente.'],
      ['⚖️', 'RLAIF multiobjetivo', 'training/alignment/', 'Aprendizaje por refuerzo a partir de feedback de IA que equilibra utilidad, inocuidad y honestidad, además de objetivos propios de cada dominio (arXiv:2406.07295).'],
      ['❓', 'Incertidumbre honesta', '<uncertain>', 'Cuando el modelo no está seguro lo indica en lugar de inventar. La marca se mantiene en la respuesta y la consulta puede derivarse a un modelo más potente.'],
      ['🔎', 'Verificación de hechos', '<fact_check>', 'Se extraen y verifican las afirmaciones, y las posibles contradicciones se muestran al usuario. Las correcciones verificadas se convierten en datos de entrenamiento.'],
      ['✅', 'Autoverificación', '<verify> · <plan>', 'El modelo planifica la tarea y revisa su propia respuesta antes de continuar.'],
      ['📜', 'Cumplimiento de licencias open source', 'training/safety/', 'Una configuración de cumplimiento recoge las licencias y los usos permitidos de los modelos open source que actúan como expertos en el entrenamiento por consenso.']
    ],
    principlesTitle: 'Nuestros principios',
    principles: [
      'No discriminatoria',
      'No manipuladora',
      'Respetuosa con las diferencias culturales e individuales',
      'Transparente: código abierto y backlog público'
    ],
    noteTitle: 'Estado actual',
    note: 'El sistema de verificación es heurístico y deliberadamente ligero: es una red de seguridad, no una garantía. El trabajo de alineamiento evoluciona junto con el resto del código de investigación.'
  }
};

const Alignment = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = content[language];

  return (
    <>
      <SEO
        title={t.alignment.title}
        description={t.alignment.subtitle}
        keywords={['AI Alignment', 'AI Safety', 'RLAIF', 'Constitutional AI', 'Fact checking', 'Responsible AI', 'CapibaraGPT']}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-6 text-4xl font-light md:text-5xl">{t.alignment.title}</h1>
            <p className="mb-16 max-w-3xl text-xl text-gray-300">{t.alignment.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()}>
            <h2 className="mb-8 text-3xl font-light">{c.methodsTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {c.methods.map(([icon, title, where, desc], i) => (
                <motion.div key={title} {...fadeUp(i * 0.04)} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-1 text-xl font-light">{title}</h3>
                  <code className="block mb-3 text-sm text-purple-300">{where}</code>
                  <p className="text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.principlesTitle}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {c.principles.map(p => (
                <li key={p} className={`${card} flex items-center gap-3`}>
                  <Icon name="✨" size="sm" />
                  <span className="text-gray-200">{p}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section {...fadeUp()} className={statusNote}>
            <h2 className="mb-3 text-xl font-light text-amber-200">{c.noteTitle}</h2>
            <p className="text-gray-300">{c.note}</p>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default Alignment;
