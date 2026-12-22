import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';
import Icon from '../components/Icon';
import { card, fadeUp, statusNote } from '../components/ui';

const content = {
  en: {
    seoTitle: 'Hybrid quantum AI computing: QMamba-R',
    seoDescription: 'Our hybrid computing R&D line combines HPC, AI and quantum processors. QMamba-R: state-space models and a neutral-atom QPU for plasma stability in fusion.',
    eyebrow: 'R&D line',
    title: 'Hybrid computing: AI, HPC and quantum',
    subtitle: 'Our research line is not general AI but hybrid computing: supercomputers, compact AI models and quantum processors working together, each one doing the part of the problem it does best.',
    pillarsTitle: 'How we approach it',
    pillars: [
      ['🖥️', 'HPC', 'Supercomputers for training, large simulations and the classical side of every hybrid workflow, on European infrastructure.'],
      ['🧠', 'AI', 'Compact state-space models (SSM/Mamba) that learn the dynamics of complex systems and run efficiently on long sequences.'],
      ['⚛️', 'Quantum', 'Quantum processors only where they add value, integrated into the HPC workflow instead of running as isolated experiments.']
    ],
    projectStatus: 'R&D project · in preparation',
    projectTitle: 'QMamba-R',
    projectLead: 'A hybrid quantum-classical architecture that combines state-space models with quantum processing units (QPUs), designed to run on EuroHPC infrastructure.',
    infraText: 'QMamba-R is designed for the European supercomputing and quantum computing infrastructure of the EuroHPC Joint Undertaking.',
    elements: [
      ['🔀', 'Hybrid SSM + QPU architecture', 'Mamba-style state-space models handle the time series; the quantum processor is called for the sub-problems where it can contribute.'],
      ['🔥', 'Use case: plasma stability', 'Applied to the stabilisation of plasma in nuclear fusion reactors, where fast and reliable predictions of instabilities are critical.'],
      ['⚛️', 'Neutral-atom QPU', 'The main target is Ruby, the neutral-atom quantum simulator of the EuroHPC HPCQS project, integrated into a supercomputing centre in France.'],
      ['🧩', 'QUM: one language for any QPU', 'Quantum Unified Machine, our hardware-agnostic quantum DSL in Python, acts as the orchestrator language, so workflows are not tied to one machine.'],
      ['🎛️', 'AI-assisted QPU calibration', 'A module that uses AI to calibrate quantum processors, a building block we also see for European quantum computers and networks.']
    ],
    exploringTitle: 'What we are evaluating',
    exploringIntro: 'Part of the research is finding which quantum computation really helps plasma control. These are the candidates we are comparing:',
    exploring: [
      ['Quantum reservoir computing', 'Using the natural dynamics of the atom array as a reservoir to process time series.'],
      ['QUBO / MIS optimisation', 'Formulating control decisions as optimisation problems that neutral-atom arrays solve natively.'],
      ['Reduced-model simulation', 'Simulating simplified plasma models on the quantum processor to feed the classical model.']
    ],
    posterTitle: 'Project poster',
    posterIntro: 'The Phase 1 plan at a glance: how the neutral-atom reservoir is tested on real tokamak data, the matched classical controls, the hardware budget and the decision gate. It describes planned work, not results.',
    posterAlt: 'QMamba-R project poster: can 100 atoms forecast a fusion plasma? Pipeline from FAIR-MAST plasma signals to a 100-atom reservoir on the Ruby QPU and a 100 ms plasma-current forecast, with benchmark, controls, hardware, 18-month plan and decision gate.',
    posterOpen: 'Open full size',
    posterPdf: 'Download PDF',
    noteTitle: 'Current status',
    note: 'QMamba-R is in its design phase: architecture, use case and target hardware are defined, and the experiments are being prepared. We will publish results as they become available.',
    ctaTitle: 'Do you work on fusion, HPC or quantum computing?',
    ctaText: 'We are looking for research groups and centres to collaborate with. Write to us at'
  },
  es: {
    seoTitle: 'Computación híbrida IA-cuántica: QMamba-R',
    seoDescription: 'Nuestra línea de I+D en computación híbrida une HPC, IA y procesadores cuánticos. QMamba-R: modelos de espacio de estados y una QPU de átomos neutros para la fusión.',
    eyebrow: 'Línea de I+D',
    title: 'Computación híbrida: IA, HPC y cuántica',
    subtitle: 'Nuestra línea de avance no es la IA general, sino la computación híbrida: supercomputadores, modelos de IA compactos y procesadores cuánticos trabajando juntos, cada uno en la parte del problema que mejor resuelve.',
    pillarsTitle: 'Cómo lo planteamos',
    pillars: [
      ['🖥️', 'HPC', 'Supercomputadores para el entrenamiento, las grandes simulaciones y la parte clásica de cada flujo híbrido, sobre infraestructura europea.'],
      ['🧠', 'IA', 'Modelos de espacio de estados compactos (SSM/Mamba) que aprenden la dinámica de sistemas complejos y trabajan con eficiencia sobre secuencias largas.'],
      ['⚛️', 'Cuántica', 'Procesadores cuánticos solo donde aportan valor, integrados en el flujo HPC en lugar de como experimentos aislados.']
    ],
    projectStatus: 'Proyecto de I+D · en preparación',
    projectTitle: 'QMamba-R',
    projectLead: 'Una arquitectura híbrida cuántico-clásica que combina modelos de espacio de estados con procesadores cuánticos (QPU), diseñada para ejecutarse sobre la infraestructura de EuroHPC.',
    infraText: 'QMamba-R se diseña para la infraestructura europea de supercomputación y computación cuántica de EuroHPC Joint Undertaking.',
    elements: [
      ['🔀', 'Arquitectura híbrida SSM + QPU', 'Los modelos de espacio de estados tipo Mamba se encargan de las series temporales; el procesador cuántico entra en los subproblemas donde puede aportar.'],
      ['🔥', 'Caso de uso: estabilidad del plasma', 'Aplicado a la estabilización del plasma en reactores de fusión nuclear, donde predecir las inestabilidades rápido y con fiabilidad es crítico.'],
      ['⚛️', 'QPU de átomos neutros', 'El objetivo principal es Ruby, el simulador cuántico de átomos neutros del proyecto HPCQS de EuroHPC, integrado en un centro de supercomputación en Francia.'],
      ['🧩', 'QUM: un lenguaje para cualquier QPU', 'Quantum Unified Machine, nuestro lenguaje cuántico en Python independiente del hardware, hace de lenguaje del orquestador para no atar los flujos a una sola máquina.'],
      ['🎛️', 'Calibración de QPUs con IA', 'Un módulo que usa IA para calibrar procesadores cuánticos, una pieza que vemos útil también para los ordenadores y redes cuánticas europeos.']
    ],
    exploringTitle: 'Qué estamos evaluando',
    exploringIntro: 'Parte de la investigación es averiguar qué cálculo cuántico ayuda de verdad al control del plasma. Estas son las opciones que comparamos:',
    exploring: [
      ['Reservoir computing cuántico', 'Usar la dinámica natural de la red de átomos como reservorio para procesar series temporales.'],
      ['Optimización QUBO / MIS', 'Formular las decisiones de control como problemas de optimización que las redes de átomos neutros resuelven de forma nativa.'],
      ['Simulación de modelos reducidos', 'Simular modelos simplificados del plasma en el procesador cuántico para alimentar al modelo clásico.']
    ],
    posterTitle: 'Póster del proyecto',
    posterIntro: 'El plan de la Fase 1 de un vistazo: cómo se prueba el reservorio de átomos neutros con datos reales de tokamak, los controles clásicos equivalentes, el presupuesto de hardware y la puerta de decisión. Describe trabajo previsto, no resultados.',
    posterAlt: 'Póster del proyecto QMamba-R: ¿pueden 100 átomos predecir un plasma de fusión? Flujo desde las señales de plasma de FAIR-MAST hasta un reservorio de 100 átomos en la QPU Ruby y una predicción de la corriente de plasma a 100 ms, con benchmark, controles, hardware, plan de 18 meses y puerta de decisión.',
    posterOpen: 'Ver a tamaño completo',
    posterPdf: 'Descargar PDF',
    noteTitle: 'Estado actual',
    note: 'QMamba-R está en fase de diseño: la arquitectura, el caso de uso y el hardware objetivo están definidos y los experimentos se están preparando. Publicaremos los resultados a medida que los tengamos.',
    ctaTitle: '¿Trabajas en fusión, HPC o computación cuántica?',
    ctaText: 'Buscamos grupos de investigación y centros con los que colaborar. Escríbenos a'
  }
};

const HybridComputing = () => {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <>
      <SEO
        title={c.seoTitle}
        description={c.seoDescription}
        keywords={language === 'es'
          ? ['computación híbrida', 'IA cuántica', 'computación cuántica', 'HPC', 'EuroHPC', 'QMamba-R', 'fusión nuclear', 'átomos neutros']
          : ['hybrid computing', 'quantum AI', 'quantum computing', 'HPC', 'EuroHPC', 'QMamba-R', 'nuclear fusion', 'neutral atoms']}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="inline-block mb-6 px-4 py-2 text-sm rounded-full border border-purple-500/40 bg-purple-900/30 text-purple-200">{c.eyebrow}</p>
            <h1 className="mb-6 text-5xl font-light md:text-6xl">{c.title}</h1>
            <p className="max-w-4xl text-xl leading-relaxed text-gray-300">{c.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()} className="mt-20">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.pillarsTitle}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {c.pillars.map(([icon, title, desc], i) => (
                <motion.div key={title} {...fadeUp(i * 0.05)} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-3 text-xl font-light">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <p className="inline-block mb-4 px-4 py-2 text-sm rounded-full border border-amber-500/40 bg-amber-900/20 text-amber-200">{c.projectStatus}</p>
            <h2 className="mb-4 text-4xl font-light md:text-5xl">{c.projectTitle}</h2>
            <p className="mb-8 max-w-4xl text-xl leading-relaxed text-gray-300">{c.projectLead}</p>
            <div className={`${card} mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center`}>
              <a href="https://eurohpc-ju.europa.eu/" target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
                <img src="/partners/eurohpc-ju-negative.svg" alt="EuroHPC Joint Undertaking" width={276} height={120} className="h-24 w-auto sm:h-28" />
              </a>
              <p className="text-gray-300">{c.infraText}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.elements.map(([icon, title, desc], i) => (
                <motion.div key={title} {...fadeUp(i * 0.05)} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-3 text-xl font-light">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.exploringTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.exploringIntro}</p>
            <ul className="grid gap-4 md:grid-cols-3">
              {c.exploring.map(([title, desc]) => (
                <li key={title} className={`${card} flex items-start gap-4`}>
                  <Icon name="✨" size="sm" className="mt-1" />
                  <div>
                    <h3 className="mb-1 text-lg font-light text-white">{title}</h3>
                    <p className="text-gray-300">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.posterTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.posterIntro}</p>
            <figure className={`${card} mx-auto max-w-4xl`}>
              <a href="/images/qmamba/qmamba-r-poster.webp" target="_blank" rel="noopener" className="block overflow-hidden rounded-xl">
                <img
                  src="/images/qmamba/qmamba-r-poster-900.webp"
                  srcSet="/images/qmamba/qmamba-r-poster-900.webp 900w, /images/qmamba/qmamba-r-poster.webp 1800w"
                  sizes="(min-width: 896px) 848px, 100vw"
                  alt={c.posterAlt}
                  width={900}
                  height={1199}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="mt-4 flex flex-wrap gap-4 text-sm">
                <a href="/images/qmamba/qmamba-r-poster.webp" target="_blank" rel="noopener" className="text-purple-300 underline hover:text-white">{c.posterOpen}</a>
                <a href="/images/qmamba/qmamba-r-poster.pdf" download className="text-purple-300 underline hover:text-white">{c.posterPdf}</a>
              </figcaption>
            </figure>
          </motion.section>

          <motion.section {...fadeUp()} className={statusNote}>
            <h2 className="mb-3 text-xl font-light text-amber-200">{c.noteTitle}</h2>
            <p className="text-gray-300">{c.note}</p>
          </motion.section>

          <motion.section {...fadeUp()} className={`${card} mt-12 text-center`}>
            <h2 className="mb-3 text-2xl font-light">{c.ctaTitle}</h2>
            <p className="text-gray-300">
              {c.ctaText}{' '}
              <a href="mailto:info@anachroni.co" className="text-purple-300 underline hover:text-white">info@anachroni.co</a>.
            </p>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default HybridComputing;
