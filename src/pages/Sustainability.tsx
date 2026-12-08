import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';
import Icon from '../components/Icon';

const content = {
  en: {
    metricsTitle: 'Measured efficiency',
    metrics: [
      ['0', 'GPUs needed to train and run'],
      ['×4', 'less memory with INT8, same greedy output'],
      ['30–40%', 'fewer input tokens with TOON'],
      ['~90 MB', 'smallest tested GGUF model']
    ],
    practicesTitle: 'Efficiency by design',
    practices: [
      ['🖥️', 'CPU-first training', 'Models from ~4M to ~202M parameters train on Google Axion ARM64 CPUs (c4a-standard-32) with JAX. Measured throughput was 8–12× better than initial estimates.'],
      ['⚡', 'Lean inference', 'KV caching speeds up decoding 1.21× and INT8 quantization cuts memory by four with a 100% greedy match, so models run on commodity hardware.'],
      ['🏠', 'Local first', 'Answers come from the local model by default. A stronger external model is only called when the local one flags uncertainty, plus a small exploration sample.'],
      ['🗜️', 'Fewer tokens', 'Retrieved and web context is compressed with TOON, so each request needs fewer input tokens and less compute.'],
      ['♻️', 'Reusing every interaction', 'Searches, fact-checks and routed answers are captured as training data, reducing the need for new labelling and repeated large runs.'],
      ['📦', 'Right-sized models', 'Task-specific compact models instead of one huge general model: the smallest tested drop-in fits in about 90 MB.']
    ],
    noteTitle: 'What we do not claim yet',
    note: 'We have not yet published audited figures for energy, water or CO₂ per inference, so we do not show them here. Efficiency numbers come from the CapibaraGPT v3 repository and can vary across machines.'
  },
  es: {
    metricsTitle: 'Eficiencia medida',
    metrics: [
      ['0', 'GPUs necesarias para entrenar y ejecutar'],
      ['×4', 'menos memoria con INT8, misma salida greedy'],
      ['30–40%', 'menos tokens de entrada con TOON'],
      ['~90 MB', 'el modelo GGUF probado más pequeño']
    ],
    practicesTitle: 'Eficiencia desde el diseño',
    practices: [
      ['🖥️', 'Entrenamiento en CPU', 'Modelos de ~4M a ~202M parámetros se entrenan en CPUs Google Axion ARM64 (c4a-standard-32) con JAX. El rendimiento medido fue de 8 a 12 veces mejor que las estimaciones iniciales.'],
      ['⚡', 'Inferencia ligera', 'La caché KV acelera la decodificación 1,21× y la cuantización INT8 reduce la memoria a la cuarta parte con un 100% de coincidencia greedy, así que los modelos funcionan en hardware corriente.'],
      ['🏠', 'Primero en local', 'Las respuestas salen por defecto del modelo local. Solo se llama a un modelo externo más potente cuando el local indica incertidumbre, más una pequeña muestra de exploración.'],
      ['🗜️', 'Menos tokens', 'El contexto recuperado y de la web se comprime con TOON, así que cada petición necesita menos tokens de entrada y menos cómputo.'],
      ['♻️', 'Aprovechar cada interacción', 'Las búsquedas, verificaciones y respuestas derivadas se guardan como datos de entrenamiento, lo que reduce la necesidad de etiquetar datos nuevos y de repetir grandes entrenamientos.'],
      ['📦', 'Modelos a medida', 'Modelos compactos para cada tarea en lugar de un único modelo enorme: la alternativa probada más pequeña ocupa unos 90 MB.']
    ],
    noteTitle: 'Lo que todavía no afirmamos',
    note: 'Aún no hemos publicado cifras auditadas de energía, agua o CO₂ por inferencia, así que no las mostramos aquí. Los datos de eficiencia proceden del repositorio de CapibaraGPT v3 y pueden variar según la máquina.'
  }
};

const Sustainability = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = content[language];

  return (
    <>
      <SEO
        title={t.sustainability.title}
        description={t.sustainability.subtitle}
        keywords={['Sustainable AI', 'Green AI', 'CPU inference', 'Google Axion', 'INT8 quantization', 'Energy efficiency']}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-6 text-4xl font-light md:text-5xl">{t.sustainability.title}</h1>
            <p className="mb-16 max-w-3xl text-xl text-gray-300">{t.sustainability.subtitle}</p>
          </motion.div>

          <motion.section {...fadeUp()}>
            <h2 className="mb-8 text-3xl font-light">{c.metricsTitle}</h2>
            <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
              {c.metrics.map(([value, label]) => (
                <div key={label} className={`${card} text-center`}>
                  <div className="mb-2 text-4xl font-light text-green-300">{value}</div>
                  <div className="text-gray-300">{label}</div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light">{c.practicesTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.practices.map(([icon, title, desc], i) => (
                <motion.div key={title} {...fadeUp(i * 0.04)} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-2 text-xl font-light">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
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

export default Sustainability;
