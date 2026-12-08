import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';
import Icon from '../components/Icon';

const content = {
  en: {
    metricsTitle: 'The codebase in numbers',
    metrics: [
      ['~609', 'Python files'],
      ['~186k', 'lines of Python'],
      ['~925', 'test functions'],
      ['3', 'compute backends']
    ],
    metricsNote: 'Measured on the public repository on 7 December 2026 (commit bc1bf9f).',
    modelTitle: 'The model: native hybrid backbone',
    modelIntro: 'The default model interleaves Transformer and Mamba blocks: by default even layers are state-space (SSM) and odd layers are attention, so long sequences stay cheap without giving up precise attention.',
    modelParts: [
      ['Embedding', 'Token embedding; weight tying with the output head is optional.'],
      ['Attention blocks', 'RMSNorm → causal attention with RoPE → SwiGLU MLP.'],
      ['Mamba blocks', 'Short convolution → selective state-space scan → SiLU gate, with masked recurrence and FP32 state.'],
      ['Output', 'Final RMSNorm and lm_head (a separate matrix in the presets), plus L-MTP heads that predict several tokens per step.']
    ],
    scanTitle: 'Selective scan',
    scanText: 'The SSM recurrence runs in sequential, associative (parallel) or chunked mode, checked against a reference implementation and a streaming continuation: CI compares outputs, states and gradients across all of them.',
    layoutTitle: 'How the stack is organized',
    layout: [
      ['training/', '~35k LOC', 'Training systems and strategies: consensus, federated paths, L-MTP and the training-data capture pipeline.'],
      ['capibara/', '~22k LOC', 'Specialized modules: vector quantization, state-space models, routers, safety guardrails and watermarking.'],
      ['core/', '~18k LOC', 'Model and runtime components: modular model with its submodel contract, Think-Anywhere and the special-token framework.'],
      ['scripts/', '~15k LOC', 'Launchers for Axion and TPU training, corpus download and preparation, and GGUF export.'],
      ['data/', '~12k LOC', 'Dataset tooling: streaming download, cleaning and tokenization into shards.'],
      ['services/', '~11k LOC', 'Optional service-level integrations.'],
      ['sub_models/', '~10k LOC', 'Specialized expert modules.'],
      ['inference/', '~7k LOC', 'Inference engines: backend selection, KV cache, INT8, L-MTP decoding and streaming filters.'],
      ['tests/', '64 files', 'Unit, integration, security and numerical regression suites.']
    ],
    backendsTitle: 'One codebase, three compute backends',
    backends: [
      ['🖥️', 'CPU', 'Default. The native hybrid backbone trains on Google Axion ARM64 with JAX; inference with INT8, GGUF/llama.cpp and a pure-NumPy backbone.'],
      ['⚡', 'GPU', 'Optional, via PyTorch + CUDA.'],
      ['🧮', 'TPU', 'Optional, via JAX + Flax, with a TPU v6e trainer and configuration in training/tpu/.']
    ],
    pipelineTitle: 'Self-improving inference loop',
    pipelineIntro: 'Every interaction can become training data. The ConfidenceRouter and the special-token handlers turn high-signal moments into new SFT and DPO pairs.',
    pipeline: [
      ['1', 'Local answer', 'The local model answers the user query.'],
      ['2', 'Confidence check', 'If it emits <uncertain> or <fact_check>, the query is routed to a stronger external model.'],
      ['3', 'Live grounding', '<web_search> fetches live results, injects them inline and indexes them in the local RAG store.'],
      ['4', 'Capture', 'Teacher vs. student answers become DPO pairs; grounded answers become SFT pairs.']
    ],
    servingTitle: 'Production CPU pipeline',
    serving: [
      ['KV cache', '1.21× decode speedup'],
      ['INT8 quantization', '×4 memory reduction · 100% greedy match'],
      ['Gate inference loop', 'Online Think-Anywhere gate training'],
      ['CPU server', 'FastAPI + thread pool + bounded queue'],
      ['Evaluation', '8-task pass@k code harness']
    ],
    statusTitle: 'Current status',
    status: 'This is an active research codebase, not a production-hardened product. Some advanced paths still include placeholder logic, hardware-specific features depend on external stacks, and pending work is tracked publicly in BACKLOG.md with scope and exit criteria.'
  },
  es: {
    metricsTitle: 'El código en cifras',
    metrics: [
      ['~609', 'archivos Python'],
      ['~186k', 'líneas de Python'],
      ['~925', 'funciones de test'],
      ['3', 'backends de cómputo']
    ],
    metricsNote: 'Medido en el repositorio público el 7 de diciembre de 2026 (commit bc1bf9f).',
    modelTitle: 'El modelo: backbone híbrido nativo',
    modelIntro: 'El modelo por defecto intercala bloques Transformer y Mamba: por defecto las capas pares son de espacio de estados (SSM) y las impares de atención, de modo que las secuencias largas siguen siendo baratas sin renunciar a la precisión de la atención.',
    modelParts: [
      ['Embedding', 'Embedding de tokens; compartir pesos con la cabeza de salida es opcional.'],
      ['Bloques de atención', 'RMSNorm → atención causal con RoPE → MLP SwiGLU.'],
      ['Bloques Mamba', 'Convolución corta → scan selectivo de espacio de estados → compuerta SiLU, con recurrencia enmascarada y estado en FP32.'],
      ['Salida', 'RMSNorm final y lm_head (una matriz propia en los presets), más cabezas L-MTP que predicen varios tokens por paso.']
    ],
    scanTitle: 'Scan selectivo',
    scanText: 'La recurrencia SSM se ejecuta en modo secuencial, asociativo (paralelo) o por bloques, contrastado con una implementación de referencia y con la continuación en streaming: la CI compara salidas, estados y gradientes entre todos ellos.',
    layoutTitle: 'Cómo está organizado',
    layout: [
      ['training/', '~35k LOC', 'Sistemas y estrategias de entrenamiento: consenso, rutas federadas, L-MTP y el pipeline de captura de datos.'],
      ['capibara/', '~22k LOC', 'Módulos especializados: cuantización vectorial, modelos de espacio de estados, routers, salvaguardas y marca de agua.'],
      ['core/', '~18k LOC', 'Componentes del modelo y del runtime: modelo modular con su contrato de submodelos, Think-Anywhere y el framework de tokens especiales.'],
      ['scripts/', '~15k LOC', 'Lanzadores de entrenamiento en Axion y TPU, descarga y preparación de corpus y exportación a GGUF.'],
      ['data/', '~12k LOC', 'Herramientas de datos: descarga en streaming, limpieza y tokenización en shards.'],
      ['services/', '~11k LOC', 'Integraciones opcionales a nivel de servicio.'],
      ['sub_models/', '~10k LOC', 'Módulos expertos especializados.'],
      ['inference/', '~7k LOC', 'Motores de inferencia: selección de backend, caché KV, INT8, decodificación L-MTP y filtros de streaming.'],
      ['tests/', '64 archivos', 'Tests unitarios, de integración, de seguridad y de regresión numérica.']
    ],
    backendsTitle: 'Un mismo código, tres backends',
    backends: [
      ['🖥️', 'CPU', 'Por defecto. El backbone híbrido nativo se entrena en Google Axion ARM64 con JAX; inferencia con INT8, GGUF/llama.cpp y un backbone en NumPy puro.'],
      ['⚡', 'GPU', 'Opcional, con PyTorch + CUDA.'],
      ['🧮', 'TPU', 'Opcional, con JAX + Flax y un entrenador y configuración para TPU v6e en training/tpu/.']
    ],
    pipelineTitle: 'Inferencia que mejora el modelo',
    pipelineIntro: 'Cada interacción puede convertirse en datos de entrenamiento. El ConfidenceRouter y los gestores de tokens especiales transforman los momentos más útiles en nuevos pares SFT y DPO.',
    pipeline: [
      ['1', 'Respuesta local', 'El modelo local responde a la consulta.'],
      ['2', 'Control de confianza', 'Si emite <uncertain> o <fact_check>, la consulta se deriva a un modelo externo más potente.'],
      ['3', 'Información en vivo', '<web_search> trae resultados actuales, los inserta en la respuesta y los indexa en el RAG local.'],
      ['4', 'Captura', 'Las respuestas profesor/alumno se guardan como pares DPO; las respuestas con fuentes, como pares SFT.']
    ],
    servingTitle: 'Pipeline de producción en CPU',
    serving: [
      ['Caché KV', '1,21× más rápido al decodificar'],
      ['Cuantización INT8', '×4 menos memoria · 100% de coincidencia greedy'],
      ['Bucle de inferencia con gate', 'Entrenamiento online del gate Think-Anywhere'],
      ['Servidor CPU', 'FastAPI + pool de hilos + cola acotada'],
      ['Evaluación', 'Banco de 8 tareas de código con pass@k']
    ],
    statusTitle: 'Estado actual',
    status: 'Es un código de investigación activo, no un producto cerrado para producción. Algunas rutas avanzadas todavía incluyen lógica provisional, ciertas funciones dependen de software y hardware externos, y el trabajo pendiente se publica en BACKLOG.md con su alcance y criterios de cierre.'
  }
};


const Architecture = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = content[language];

  return (
    <>
      <SEO
        title={t.architecture.title}
        description={t.architecture.subtitle}
        keywords={['CapibaraGPT', 'AI Architecture', 'CPU inference', 'JAX', 'Google Axion', 'Think-Anywhere', 'DPO', 'Open Source']}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-6 text-4xl font-light md:text-5xl">{t.architecture.title}</h1>
            <p className="mb-12 max-w-3xl text-xl text-gray-300">{t.architecture.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()}>
            <h2 className="mb-8 text-3xl font-light">{c.metricsTitle}</h2>
            <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
              {c.metrics.map(([value, label]) => (
                <div key={label} className={`${card} text-center`}>
                  <div className="mb-2 text-4xl font-light text-purple-300">{value}</div>
                  <div className="text-gray-300">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-gray-500">{c.metricsNote}</p>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light">{c.modelTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.modelIntro}</p>
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {c.modelParts.map(([title, desc], i) => (
                <li key={title} className={card}>
                  <div className="mb-2 text-sm text-purple-300">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="mb-2 text-lg font-light text-white">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </li>
              ))}
            </ol>
            <div className={`${card} mt-6`}>
              <h3 className="mb-2 text-lg font-light text-white">{c.scanTitle}</h3>
              <p className="text-gray-300">{c.scanText}</p>
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.layoutTitle}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {c.layout.map(([dir, size, desc], i) => (
                <motion.div key={dir} {...fadeUp(i * 0.04)} className={card}>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <code className="text-lg text-purple-300">{dir}</code>
                    <span className="text-sm text-gray-400 whitespace-nowrap">{size}</span>
                  </div>
                  <p className="text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.backendsTitle}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {c.backends.map(([icon, name, desc]) => (
                <div key={name} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-2 text-xl font-light">{name}</h3>
                  <p className="text-gray-300">{desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-4 text-3xl font-light">{c.pipelineTitle}</h2>
            <p className="mb-8 max-w-4xl text-lg text-gray-300">{c.pipelineIntro}</p>
            <ol className="grid gap-6 md:grid-cols-4">
              {c.pipeline.map(([n, title, desc]) => (
                <li key={n} className={card}>
                  <div className="flex items-center justify-center mb-4 w-10 h-10 rounded-full bg-purple-600 text-lg">{n}</div>
                  <h3 className="mb-2 text-lg font-light">{title}</h3>
                  <p className="text-sm text-gray-300">{desc}</p>
                </li>
              ))}
            </ol>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.servingTitle}</h2>
            <div className={card}>
              <dl className="divide-y divide-purple-500/10">
                {c.serving.map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="text-white">{k}</dt>
                    <dd className="text-gray-300 sm:text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className={statusNote}>
            <h2 className="mb-3 text-xl font-light text-amber-200">{c.statusTitle}</h2>
            <p className="text-gray-300">{c.status}</p>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default Architecture;
