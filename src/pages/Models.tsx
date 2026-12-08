import { motion } from 'framer-motion';
import { Link } from '../components/LocalizedLink';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';
import Icon from '../components/Icon';

const REPO_URL = 'https://github.com/anachroni-co/capibaraGPT_v3';

const content = {
  en: {
    status: 'Active research codebase · Open source · Dual license (open + commercial)',
    repo: 'View on GitHub',
    architecture: 'See the architecture',
    layers: 'Layers & submodels',
    relation: 'CapibaraGPT is our research foundation model. Looking for a ready-to-use product for your business? See',
    capabilitiesTitle: 'What makes CapibaraGPT v3 different',
    capabilities: [
      { icon: '💭', title: 'Think-Anywhere reasoning', description: 'The model can insert reasoning blocks at any point while generating, spending compute exactly where the task is hardest. Based on "Think Anywhere in Code Generation" (2026), trained with GRPO rewards.' },
      { icon: '🏷️', title: 'Structured special tokens', description: 'Built-in <plan>, <verify>, <debug>, <search>, <web_search>, <fact_check>, <uncertain> and <lang:XX> tokens, stripped from the final answer or surfaced to the UI when useful.' },
      { icon: '🔁', title: 'Self-improving data capture', description: 'Web searches, fact-checks and low-confidence answers routed to a stronger model are logged automatically as SFT and DPO training pairs.' },
      { icon: '🖥️', title: 'CPU-first inference', description: 'Runs on commodity CPUs with no GPU: KV cache (1.21× decode speedup), INT8 (×4 less memory, 100% greedy match) and GGUF export for llama.cpp.' },
      { icon: '⏩', title: 'Multi-token prediction', description: 'L-MTP look-ahead training (arXiv:2505.17505): −26% next-token loss after 600 CPU steps and 7 tokens per inference step.' },
      { icon: '🗜️', title: 'TOON context compression', description: 'Retrieved and web context is serialized in Token-Oriented Object Notation, using ~30–40% fewer input tokens.' }
    ],
    presetsTitle: 'Model sizes',
    presetsIntro: 'Slim presets trained on Google Axion ARM64 (c4a-standard-32, 32 vCPU) with the JAX CPU backend — no GPU or TPU required. TPU v5e/v6e launchers are also available.',
    presetHeaders: ['Preset', 'Parameters', 'Hidden size', 'Layers', 'Heads', 'Context', 'Axion tok/s', '5k steps'],
    cpuTitle: 'Runs anywhere',
    cpuIntro: 'A pure-NumPy transformer backbone trains and runs on any CPU. Drop any GGUF file into models/ and it is picked up automatically.',
    numpyStats: [
      ['Architecture', '6 layers · 6 heads · d=384'],
      ['Parameters', '10.9M'],
      ['Loss after 2,000 steps', '6.30 → 3.08 nats/byte (−51%)'],
      ['Throughput', '~1,350 tok/s on CPU']
    ],
    ggufTitle: 'Tested open-source drop-in models',
    corpusTitle: 'Curated multilingual training corpus',
    corpusIntro: '~1.1B tokens streamed from Hugging Face in Parquet format and validated on Google Axion, with a focus on Galician, Spanish, Portuguese and English.',
    corpusHeaders: ['Corpus', 'Tokens', 'Quality'],
    corpus: [
      ['Spanish Wikipedia', '510M', 'High'],
      ['Portuguese Wikipedia', '200M', 'High'],
      ['C4 English', '200M', 'High'],
      ['Python code (SmolLM)', '100M', 'High'],
      ['Galician Wikipedia', '51M', 'High'],
      ['Other programming languages', '~50M', 'Medium–High'],
      ['Trisquel website (en/es)', '~5M', 'Medium']
    ],
    noteTitle: 'Current status',
    note: 'CapibaraGPT v3 is an active research stack, not a production-hardened product. Some modules are fully functional and others are still being implemented; pending work is tracked publicly in BACKLOG.md. Performance figures can vary across machines.'
  },
  es: {
    status: 'Código de investigación activo · Open source · Licencia dual (abierta + comercial)',
    repo: 'Ver en GitHub',
    architecture: 'Ver la arquitectura',
    layers: 'Capas y submodelos',
    relation: 'CapibaraGPT es nuestro modelo fundacional de investigación. ¿Buscas un producto listo para usar en tu empresa? Mira',
    capabilitiesTitle: 'Qué hace diferente a CapibaraGPT v3',
    capabilities: [
      { icon: '💭', title: 'Razonamiento Think-Anywhere', description: 'El modelo puede insertar bloques de razonamiento en cualquier punto de la generación, dedicando cómputo justo donde la tarea es más difícil. Basado en "Think Anywhere in Code Generation" (2026) y entrenado con recompensas GRPO.' },
      { icon: '🏷️', title: 'Tokens especiales estructurados', description: 'Tokens <plan>, <verify>, <debug>, <search>, <web_search>, <fact_check>, <uncertain> y <lang:XX> integrados, que se eliminan de la respuesta final o se muestran en la interfaz cuando aportan.' },
      { icon: '🔁', title: 'Captura de datos que mejora el modelo', description: 'Las búsquedas web, las verificaciones y las respuestas de baja confianza derivadas a un modelo más potente se guardan automáticamente como pares de entrenamiento SFT y DPO.' },
      { icon: '🖥️', title: 'Inferencia pensada para CPU', description: 'Funciona en CPUs normales sin GPU: caché KV (1,21× más rápido al decodificar), INT8 (×4 menos memoria, 100% de coincidencia greedy) y exportación GGUF para llama.cpp.' },
      { icon: '⏩', title: 'Predicción de varios tokens', description: 'Entrenamiento L-MTP con anticipación (arXiv:2505.17505): −26% de pérdida tras 600 pasos en CPU y 7 tokens por paso de inferencia.' },
      { icon: '🗜️', title: 'Compresión de contexto TOON', description: 'El contexto recuperado y de la web se serializa en Token-Oriented Object Notation, con un ~30–40% menos de tokens de entrada.' }
    ],
    presetsTitle: 'Tamaños de modelo',
    presetsIntro: 'Configuraciones Slim entrenadas en Google Axion ARM64 (c4a-standard-32, 32 vCPU) con el backend de JAX para CPU, sin GPU ni TPU. También hay lanzadores para TPU v5e/v6e.',
    presetHeaders: ['Preset', 'Parámetros', 'Dim. oculta', 'Capas', 'Cabezas', 'Contexto', 'tok/s Axion', '5k pasos'],
    cpuTitle: 'Funciona en cualquier sitio',
    cpuIntro: 'Un backbone transformer en NumPy puro se entrena y ejecuta en cualquier CPU. Basta con dejar un archivo GGUF en models/ para que se use automáticamente.',
    numpyStats: [
      ['Arquitectura', '6 capas · 6 cabezas · d=384'],
      ['Parámetros', '10,9M'],
      ['Pérdida tras 2.000 pasos', '6,30 → 3,08 nats/byte (−51%)'],
      ['Rendimiento', '~1.350 tok/s en CPU']
    ],
    ggufTitle: 'Modelos open source probados como alternativa',
    corpusTitle: 'Corpus de entrenamiento multilingüe curado',
    corpusIntro: '~1.100 millones de tokens descargados desde Hugging Face en formato Parquet y validados en Google Axion, con foco en gallego, español, portugués e inglés.',
    corpusHeaders: ['Corpus', 'Tokens', 'Calidad'],
    corpus: [
      ['Wikipedia en español', '510M', 'Alta'],
      ['Wikipedia en portugués', '200M', 'Alta'],
      ['C4 inglés', '200M', 'Alta'],
      ['Código Python (SmolLM)', '100M', 'Alta'],
      ['Wikipedia en gallego', '51M', 'Alta'],
      ['Otros lenguajes de programación', '~50M', 'Media–Alta'],
      ['Web de Trisquel (en/es)', '~5M', 'Media']
    ],
    noteTitle: 'Estado actual',
    note: 'CapibaraGPT v3 es una plataforma de investigación activa, no un producto cerrado para producción. Algunos módulos son plenamente funcionales y otros siguen en desarrollo; el trabajo pendiente se publica en BACKLOG.md. Las cifras de rendimiento pueden variar según la máquina.'
  }
};

const presets = [
  ['smoke', '~4M', '256', '4', '4', '256', '~25,000', '~1 min'],
  ['small', '~34M', '512', '8', '8', '512', '~3,400', '~6 h'],
  ['medium', '~114M', '768', '12', '12', '1024', '~800', '~27 h'],
  ['full', '~202M', '1024', '12', '16', '2048', '~200', '~4 d']
];

const ggufModels = [
  ['SmolLM2-135M-Instruct (Q4_K_M)', '~90 MB'],
  ['Qwen2.5-0.5B-Instruct (Q4_K_M)', '~370 MB'],
  ['TinyLlama-1.1B-Chat (Q4_K_M)', '~670 MB']
];


const Table = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm md:text-base">
      <thead>
        <tr className="border-b border-purple-500/30 text-purple-300">
          {headers.map(h => <th key={h} className="py-3 pr-4 font-medium whitespace-nowrap">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row[0]} className="border-b border-purple-500/10">
            {row.map((cell, i) => (
              <td key={i} className={`py-3 pr-4 whitespace-nowrap ${i === 0 ? 'text-white' : 'text-gray-300'}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Models = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = content[language];

  return (
    <>
      <SEO
        title={t.models.title}
        description={t.models.subtitle}
        keywords={['CapibaraGPT', 'Open Source LLM', 'Think-Anywhere', 'CPU inference', 'GGUF', 'Google Axion', 'Multilingual', 'Galician']}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-6 text-5xl font-light md:text-6xl">{t.models.title}</h1>
            <p className="mb-6 max-w-4xl text-xl leading-relaxed text-gray-300 md:text-2xl">{t.models.subtitle}</p>
            <p className="inline-block mb-8 px-4 py-2 text-sm rounded-full border border-purple-500/40 bg-purple-900/30 text-purple-200">{c.status}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-center rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all">
                {c.repo}
              </a>
              <Link to="/architecture" className="px-6 py-3 text-center rounded-lg border-2 border-purple-600 hover:bg-purple-900/30 transition-all">
                {c.architecture}
              </Link>
              <Link to="/experimental-layers" className="px-6 py-3 text-center rounded-lg border-2 border-purple-600 hover:bg-purple-900/30 transition-all">
                {c.layers}
              </Link>
            </div>
            <p className="mt-6 text-gray-400">
              {c.relation} <Link to="/capibara6" className="text-purple-300 underline hover:text-white">Capibara6</Link>.
            </p>
          </motion.div>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.capabilitiesTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.capabilities.map((item, i) => (
                <motion.div key={item.title} {...fadeUp(i * 0.05)} className={card}>
                  <Icon name={item.icon} className="mb-4" />
                  <h3 className="mb-3 text-xl font-light">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.presetsTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.presetsIntro}</p>
            <div className={card}>
              <Table headers={c.presetHeaders} rows={presets} />
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.cpuTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.cpuIntro}</p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className={card}>
                <h3 className="mb-4 text-xl font-light">TransformerNumpyBackbone</h3>
                <dl className="space-y-3">
                  {c.numpyStats.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-purple-500/10 pb-2">
                      <dt className="text-gray-400">{k}</dt>
                      <dd className="text-right text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={card}>
                <h3 className="mb-4 text-xl font-light">{c.ggufTitle}</h3>
                <dl className="space-y-3">
                  {ggufModels.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-purple-500/10 pb-2">
                      <dt className="text-gray-300">{k}</dt>
                      <dd className="text-right text-white whitespace-nowrap">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.corpusTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.corpusIntro}</p>
            <div className={card}>
              <Table headers={c.corpusHeaders} rows={c.corpus} />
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

export default Models;
