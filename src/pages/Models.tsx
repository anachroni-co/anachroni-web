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
      { icon: '💭', title: 'Think-Anywhere reasoning', description: 'Reasoning blocks can appear at any point of the generation, spending compute exactly where the task gets hard. Based on "Think Anywhere in Code Generation" (2026), trained with GRPO rewards, and filtered out of the stream in real time.' },
      { icon: '🏷️', title: 'Extensible special tokens', description: '<plan>, <verify>, <debug>, <search>, <web_search>, <fact_check>, <uncertain> and <lang:XX> out of the box, plus a registry to add your own (e.g. <cite>). Internal ones are stripped; <uncertain> and <fact_check> reach the UI.' },
      { icon: '🌐', title: 'Search exactly when needed', description: '<search> queries the local RAG store and <web_search> fetches live results (Brave, Serper or DuckDuckGo) at the exact token where the model needs them, and indexes them for future questions.' },
      { icon: '🔀', title: 'Local first, with confidence routing', description: 'The local model answers by default. When it flags <uncertain> or <fact_check>, the ConfidenceRouter hands the question to a stronger external model and keeps both answers.' },
      { icon: '🔁', title: 'Learns from its own use', description: 'Web searches, fact-checks, routed answers and uncertain spans become SFT and DPO training pairs automatically, building a dataset that improves the next model.' },
      { icon: '🖥️', title: 'Production pipeline on CPU', description: 'KV cache (1.21× faster decoding), INT8 (×4 less memory, 100% greedy match), a FastAPI server with a bounded queue and a pass@k evaluation harness, all without a GPU.' },
      { icon: '⏩', title: 'Multi-token prediction', description: 'L-MTP look-ahead training (arXiv:2505.17505): −26% next-token loss after 600 CPU steps and up to 7 tokens per inference step.' },
      { icon: '🗜️', title: 'TOON context compression', description: 'Retrieved and web context is serialized in Token-Oriented Object Notation: ~30–40% fewer input tokens, lower API cost and more results per context window.' }
    ],
    updatesTitle: 'Latest in the repository',
    updatesIntro: 'Recent work merged into the public repository.',
    updates: [
      ['Hybrid SSM + attention backbone', 'Selective scan in sequential, associative and chunked modes, checked in CI against a reference and a streaming continuation for outputs, states and gradients.'],
      ['A numerically sound core', 'Causal attention, masked recurrence, FP32 normalization and optional tied embeddings enforced and covered by regression tests; L-MTP losses computed in FP32.'],
      ['Modular submodels', 'A documented contract for plugging specialized submodels, with compatibility checks that reject mismatched modules.'],
      ['Long-context and faster inference', 'KV-cache compression for long contexts and speculative decoding.'],
      ['Tools for AI Act compliance', 'Safety guardrails and cryptographic watermarking of generated text.'],
      ['An open research program', 'Public specification of nine research lines: SSMs, attention, memory, experts, data, scaling, compression, distributed training and training evolution.'],
      ['Next: MareNostrum 5', 'Training on the EuroHPC supercomputer is being prepared; the pending steps are tracked in BACKLOG.md.']
    ],
    presetsTitle: 'Model sizes',
    presetsIntro: 'Presets of the native hybrid backbone, trained on Google Axion ARM64 (c4a-standard-32, 32 vCPU) with the JAX CPU backend — no GPU or TPU required. Parameters measured by initialising each model, with a 32k BPE tokenizer and with the byte-level vocabulary (512). TPU v6e training support lives in training/tpu/.',
    presetHeaders: ['Preset', 'Parameters (BPE 32k)', 'Parameters (bytes)', 'Hidden size', 'Layers', 'Heads', 'Context'],
    presetsNote: 'Axion throughput is being re-measured for the native hybrid backbone; the figures published for the previous Slim model no longer apply.',
    cpuTitle: 'Runs anywhere',
    cpuIntro: 'A pure-NumPy transformer backbone trains and runs on any CPU, and its weights export straight to GGUF for llama.cpp. auto_backbone() picks the best available option: a GGUF file in models/, then Hugging Face, then NumPy.',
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
      { icon: '💭', title: 'Razonamiento Think-Anywhere', description: 'Los bloques de razonamiento pueden aparecer en cualquier punto de la generación, dedicando cómputo justo donde la tarea se complica. Basado en "Think Anywhere in Code Generation" (2026), entrenado con recompensas GRPO y filtrado del streaming en tiempo real.' },
      { icon: '🏷️', title: 'Tokens especiales ampliables', description: '<plan>, <verify>, <debug>, <search>, <web_search>, <fact_check>, <uncertain> y <lang:XX> de serie, y un registro para añadir los tuyos (por ejemplo, <cite>). Los internos se eliminan; <uncertain> y <fact_check> llegan a la interfaz.' },
      { icon: '🌐', title: 'Busca justo cuando lo necesita', description: '<search> consulta la base RAG local y <web_search> trae resultados en vivo (Brave, Serper o DuckDuckGo) en el token exacto en que el modelo los necesita, y los indexa para futuras preguntas.' },
      { icon: '🔀', title: 'Primero en local, con derivación por confianza', description: 'Responde el modelo local por defecto. Cuando marca <uncertain> o <fact_check>, el ConfidenceRouter pasa la pregunta a un modelo externo más potente y guarda ambas respuestas.' },
      { icon: '🔁', title: 'Aprende de su propio uso', description: 'Las búsquedas web, las verificaciones, las respuestas derivadas y los fragmentos inciertos se convierten automáticamente en pares de entrenamiento SFT y DPO para el siguiente modelo.' },
      { icon: '🖥️', title: 'Pipeline de producción en CPU', description: 'Caché KV (1,21× más rápido al decodificar), INT8 (×4 menos memoria, 100% de coincidencia greedy), servidor FastAPI con cola acotada y evaluación pass@k, todo sin GPU.' },
      { icon: '⏩', title: 'Predicción de varios tokens', description: 'Entrenamiento L-MTP con anticipación (arXiv:2505.17505): −26% de pérdida tras 600 pasos en CPU y hasta 7 tokens por paso de inferencia.' },
      { icon: '🗜️', title: 'Compresión de contexto TOON', description: 'El contexto recuperado y de la web se serializa en Token-Oriented Object Notation: un ~30–40% menos de tokens de entrada, menos coste de API y más resultados por ventana de contexto.' }
    ],
    updatesTitle: 'Lo último en el repositorio',
    updatesIntro: 'Trabajo reciente incorporado al repositorio público.',
    updates: [
      ['Backbone híbrido SSM + atención', 'Scan selectivo en modo secuencial, asociativo y por bloques, contrastado en CI con una referencia y con la continuación en streaming para salidas, estados y gradientes.'],
      ['Un núcleo numéricamente sólido', 'Atención causal, recurrencia enmascarada, normalización en FP32 y embeddings compartidos opcionales garantizados y cubiertos por tests de regresión; pérdidas L-MTP en FP32.'],
      ['Submodelos modulares', 'Un contrato documentado para conectar submodelos especializados, con comprobaciones que rechazan módulos incompatibles.'],
      ['Contexto largo e inferencia más rápida', 'Compresión de la caché KV para contextos largos y decodificación especulativa.'],
      ['Herramientas para cumplir la AI Act', 'Salvaguardas de seguridad y marca de agua criptográfica en el texto generado.'],
      ['Un programa de investigación abierto', 'Especificación pública de nueve líneas: SSM, atención, memoria, expertos, datos, escalado, compresión, entrenamiento distribuido y evolución del entrenamiento.'],
      ['Próximo paso: MareNostrum 5', 'Se está preparando el entrenamiento en el superordenador de EuroHPC; los pasos pendientes están en BACKLOG.md.']
    ],
    presetsTitle: 'Tamaños de modelo',
    presetsIntro: 'Configuraciones del backbone híbrido nativo, entrenadas en Google Axion ARM64 (c4a-standard-32, 32 vCPU) con el backend de JAX para CPU, sin GPU ni TPU. Parámetros medidos inicializando cada modelo, con un tokenizador BPE de 32k y con el vocabulario de bytes (512). El soporte de entrenamiento en TPU v6e está en training/tpu/.',
    presetHeaders: ['Preset', 'Parámetros (BPE 32k)', 'Parámetros (bytes)', 'Dim. oculta', 'Capas', 'Cabezas', 'Contexto'],
    presetsNote: 'El rendimiento en Axion se está volviendo a medir para el backbone híbrido nativo; las cifras publicadas para el modelo Slim anterior ya no se aplican.',
    cpuTitle: 'Funciona en cualquier sitio',
    cpuIntro: 'Un backbone transformer en NumPy puro se entrena y ejecuta en cualquier CPU, y sus pesos se exportan directamente a GGUF para llama.cpp. auto_backbone() elige la mejor opción disponible: un GGUF en models/, después Hugging Face y por último NumPy.',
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

// Backbone híbrido nativo (scripts/launch_axion_training.py, PRESETS).
// Parámetros contados con jax.eval_shape sobre SlimFlaxModel + HybridModelConfig
// (capibaraGPT_v3 @ bc1bf9f), con vocabulario BPE de 32k y de bytes (512).
const presets = [
  ['smoke', '19.5M', '3.4M', '256', '4', '4', '256'],
  ['small', '56.7M', '24.4M', '512', '8', '8', '512'],
  ['medium', '128.9M', '80.5M', '768', '12', '12', '1024'],
  ['full', '206.4M', '141.9M', '1024', '12', '16', '2048'],
  ['large', '520.7M', '440.1M', '1280', '24', '20', '1024']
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
        keywords={['CapibaraGPT', 'open-source LLM', 'Think-Anywhere', 'CPU inference', 'GGUF', 'Google Axion', 'SSM', 'multilingual', 'Galician']}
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
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.updatesTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.updatesIntro}</p>
            <ul className="grid gap-4 md:grid-cols-2">
              {c.updates.map(([title, desc]) => (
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
            <h2 className="mb-4 text-3xl font-light md:text-4xl">{c.presetsTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.presetsIntro}</p>
            <div className={card}>
              <Table headers={c.presetHeaders} rows={presets} />
            </div>
            <p className="mt-4 text-sm text-gray-400">{c.presetsNote}</p>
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
