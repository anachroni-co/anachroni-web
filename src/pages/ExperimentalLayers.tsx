import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';

type Status = 'development' | 'research';

const content = {
  en: {
    layersTitle: '🧠 Layers',
    layers: [
      ['Hybrid SSM + Attention stack', 'layers/ssm_hybrid_layers.py', 'Interleaves state-space (Mamba/S4) layers and self-attention throughout the depth of the model, combining linear-time long-context processing with precise attention.'],
      ['Abstract reasoning layers', 'layers/abstract_reasoning/', 'Platonic, Quineana and Game Theory layers for higher-level, abstract reasoning. Optional and disabled by default (e.g. use_platonic).'],
      ['Mixture of Rookies', 'layers/sparsity/mixture_of_rookies.py', 'A lightweight Mixture-of-Experts variant for sparse and efficient computation.'],
      ['BitNet 1.58 & affine quantizer', 'layers/sparsity/', 'Low-bit layers and quantizers that shrink memory and compute for CPU and edge deployment.']
    ],
    submodelsTitle: '🧬 Specialized submodels',
    submodels: [
      ['Mamba (SSM)', 'sub_models/mamba/', 'Linear-time sequence modelling for long contexts.'],
      ['Hybrid attention router', 'sub_models/hybrid/', 'Routes each input between Mamba and Transformer paths.'],
      ['CapiVision', 'sub_models/vision/', '1D and 2D state-space blocks (VSS) for visual processing.'],
      ['Semiotic grounding', 'sub_models/semiotic/', 'Literal, cultural and symbolic interpretation, plus a Sapir-Whorf adapter that modulates activations by detected language.'],
      ['DeepDialog', 'sub_models/deep_dialog.py', 'Multi-turn dialogue reasoning, compatible with CPU and JAX.'],
      ['Aleph-TILDE', 'sub_models/aleph_Tilde.py', 'Trainable neural rule induction, inspired by the Aleph and TILDE inductive logic systems.'],
      ['CSA expert', 'sub_models/csa_expert.py', 'Counterfactual scenario analysis, integrated with the expert router.'],
      ['CapibaraByte', 'sub_models/capibaras/', 'Byte-level model variant optimized for TPU.']
    ],
    researchTitle: '🔬 Research modules',
    researchIntro: 'Early-stage modules with incomplete implementations or unstable APIs. They are not meant for production use.',
    research: [
      ['Dual-process thinking', 'development', 'Fast intuitive and slow deliberate reasoning paths (System 1 / System 2).'],
      ['Adaptive vector quantization', 'development', 'Cache-aware adaptive VQ encoding.'],
      ['Liquid neural networks', 'research', 'Continuous-time networks with adaptive dynamics.'],
      ['Spiking networks (LiCell)', 'research', 'Spiking neural networks for energy-efficient computation.'],
      ['Spike SSM', 'research', 'Spike-based state-space models.'],
      ['Meta-BAMDP', 'research', 'Meta-learning with Bayes-adaptive MDPs for decisions under uncertainty.']
    ] as [string, Status, string][],
    status: { development: 'In development', research: 'Research' },
    noteTitle: 'How to read this page',
    note: 'Every component listed here exists in the public CapibaraGPT v3 repository, with its path shown. Their maturity varies: the core path is built around the hybrid stack, while research modules may change or be removed. See BACKLOG.md for pending work.'
  },
  es: {
    layersTitle: '🧠 Capas',
    layers: [
      ['Pila híbrida SSM + atención', 'layers/ssm_hybrid_layers.py', 'Intercala capas de espacio de estados (Mamba/S4) y de autoatención a lo largo de todo el modelo, combinando el procesamiento de contexto largo en tiempo lineal con la precisión de la atención.'],
      ['Capas de razonamiento abstracto', 'layers/abstract_reasoning/', 'Capas Platonic, Quineana y de Teoría de Juegos para razonamiento abstracto de alto nivel. Opcionales y desactivadas por defecto (p. ej. use_platonic).'],
      ['Mixture of Rookies', 'layers/sparsity/mixture_of_rookies.py', 'Una variante ligera de Mixture-of-Experts para cómputo disperso y eficiente.'],
      ['BitNet 1.58 y cuantizador afín', 'layers/sparsity/', 'Capas de pocos bits y cuantizadores que reducen memoria y cómputo para CPU y dispositivos edge.']
    ],
    submodelsTitle: '🧬 Submodelos especializados',
    submodels: [
      ['Mamba (SSM)', 'sub_models/mamba/', 'Modelado de secuencias en tiempo lineal para contextos largos.'],
      ['Router de atención híbrida', 'sub_models/hybrid/', 'Decide para cada entrada entre el camino Mamba y el Transformer.'],
      ['CapiVision', 'sub_models/vision/', 'Bloques de espacio de estados 1D y 2D (VSS) para procesamiento visual.'],
      ['Anclaje semiótico', 'sub_models/semiotic/', 'Interpretación literal, cultural y simbólica, y un adaptador Sapir-Whorf que modula las activaciones según el idioma detectado.'],
      ['DeepDialog', 'sub_models/deep_dialog.py', 'Razonamiento en diálogos de varios turnos, compatible con CPU y JAX.'],
      ['Aleph-TILDE', 'sub_models/aleph_Tilde.py', 'Inducción neuronal de reglas entrenable, inspirada en los sistemas de lógica inductiva Aleph y TILDE.'],
      ['Experto CSA', 'sub_models/csa_expert.py', 'Análisis de escenarios contrafactuales, integrado con el router de expertos.'],
      ['CapibaraByte', 'sub_models/capibaras/', 'Variante del modelo a nivel de bytes optimizada para TPU.']
    ],
    researchTitle: '🔬 Módulos de investigación',
    researchIntro: 'Módulos en fase temprana, con implementaciones incompletas o APIs inestables. No están pensados para producción.',
    research: [
      ['Pensamiento dual', 'development', 'Caminos de razonamiento rápido e intuitivo y lento y deliberado (Sistema 1 / Sistema 2).'],
      ['Cuantización vectorial adaptativa', 'development', 'Codificación VQ adaptativa con caché.'],
      ['Redes neuronales líquidas', 'research', 'Redes de tiempo continuo con dinámica adaptativa.'],
      ['Redes de impulsos (LiCell)', 'research', 'Redes neuronales de impulsos para un cómputo más eficiente en energía.'],
      ['Spike SSM', 'research', 'Modelos de espacio de estados basados en impulsos.'],
      ['Meta-BAMDP', 'research', 'Meta-aprendizaje con MDPs bayesianos adaptativos para decidir con incertidumbre.']
    ] as [string, Status, string][],
    status: { development: 'En desarrollo', research: 'Investigación' },
    noteTitle: 'Cómo leer esta página',
    note: 'Todos los componentes de esta página existen en el repositorio público de CapibaraGPT v3, con su ruta indicada. Su madurez varía: el camino principal se basa en la pila híbrida, y los módulos de investigación pueden cambiar o desaparecer. El trabajo pendiente está en BACKLOG.md.'
  }
};

const statusStyle: Record<Status, string> = {
  development: 'border-sky-500/40 bg-sky-900/30 text-sky-200',
  research: 'border-pink-500/40 bg-pink-900/30 text-pink-200'
};

const ComponentGrid = ({ items }: { items: string[][] }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map(([name, path, desc], i) => (
      <motion.div key={name} {...fadeUp(i * 0.04)} className={card}>
        <h3 className="mb-1 text-xl font-light">{name}</h3>
        <code className="block mb-3 text-sm text-purple-300">{path}</code>
        <p className="text-gray-300">{desc}</p>
      </motion.div>
    ))}
  </div>
);

const ExperimentalLayers = () => {
  const { language } = useLanguage();
  const t = translations[language].experimentalLayers;
  const c = content[language];

  return (
    <>
      <SEO
        title={t.title}
        description={t.subtitle}
        keywords={['CapibaraGPT', 'State Space Models', 'Mamba', 'Hybrid Attention', 'Mixture of Experts', 'BitNet', 'AI Research']}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-6 text-4xl font-light md:text-5xl">{t.title}</h1>
            <p className="mb-16 max-w-3xl text-xl text-gray-300">{t.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()}>
            <h2 className="mb-8 text-3xl font-light">{c.layersTitle}</h2>
            <ComponentGrid items={c.layers} />
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.submodelsTitle}</h2>
            <ComponentGrid items={c.submodels} />
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light">{c.researchTitle}</h2>
            <p className="mb-8 max-w-3xl text-lg text-gray-300">{c.researchIntro}</p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.research.map(([name, status, desc], i) => (
                <motion.div key={name} {...fadeUp(i * 0.04)} className={card}>
                  <span className={`inline-block mb-3 px-3 py-1 text-xs rounded-full border ${statusStyle[status]}`}>{c.status[status]}</span>
                  <h3 className="mb-2 text-lg font-light">{name}</h3>
                  <p className="text-sm text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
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

export default ExperimentalLayers;
