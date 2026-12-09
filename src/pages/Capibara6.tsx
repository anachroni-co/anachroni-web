import { motion } from 'framer-motion';
import { Link } from '../components/LocalizedLink';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';
import { card, fadeUp, statusNote } from '../components/ui';
import Icon from '../components/Icon';

const content = {
  en: {
    seoTitle: 'Capibara6: AI agents for business',
    seoDescription: 'AI agents for business that handle email, calendar, CRM, invoicing and WhatsApp from one chat. Deploy as SaaS, on-premise or hybrid. Request a demo.',
    keywords: ['AI agents for business', 'AI business automation', 'AI assistant for WhatsApp', 'AI CRM automation', 'on-premise AI', 'private AI', 'AI agent platform', 'Capibara6'],
    title: 'Capibara6',
    tagline: 'AI agents that automate real work in your business',
    subtitle: 'One chat that sends emails, schedules meetings, updates your CRM, issues invoices, answers customers on WhatsApp and builds reports. Every answer is backed by real tool results, never by what the model imagines.',
    status: 'Closed beta with testers',
    ctaWebsite: 'Visit capibara6.com',
    cta: 'Request beta access',
    ctaDocs: 'View documentation',
    stats: [
      ['94', 'function-calling tools'],
      ['30+', 'integrations'],
      ['1', 'isolated workspace per user'],
      ['3', 'deployment modes']
    ],
    videosTitle: 'See the AI agent platform in action',
    videos: [
      ['demo', 'Capibara6 in action: two requests running in parallel with their progress, the answer and the verifiable plan', 'In 18 seconds: ask for a report and a summary at once, watch each one progress step by step, and open the plan to check what was done.'],
      ['importar-historial', 'Importing ChatGPT history from Integrations: preview, detected preferences and import', 'Bring your ChatGPT, Claude or Gemini history: Capibara6 shows the conversations and preferences it found, you pick what it should remember, and it uses them from then on.']
    ],
    pillarsTitle: 'Why choose Capibara6 to automate with AI',
    pillars: [
      ['🧭', 'Answers anchored to reality', 'Every message becomes a verifiable plan (intent → plan → capability → artifact → event). What you see comes from the real tool result, and each answer carries a plan you can open and ask "why did you do that?".'],
      ['🔐', 'Your own isolated workspace', 'Each user gets their own knowledge base, automation instance, ERP database, CRM access, credentials, artifacts and memory. Nothing crosses between users.'],
      ['🧠', 'Learns how you work', 'An auditable memory remembers preferences across sessions, with full provenance — and discards anything that looks like a credential.'],
      ['🔁', 'Never stuck on one provider', 'The planner falls back automatically across several LLM providers, cloud or local, when one is rate-limited or down.'],
      ['📊', 'Dashboards in plain language', 'Ask "put my WhatsApp inbox on top" and get a live panel backed by a real tool.'],
      ['📄', 'Everything it creates, findable', 'Charts, PDFs, Word documents and audio are stored, indexed and searchable in natural language.']
    ],
    toolsTitle: 'Integrations with the tools your business already uses',
    tools: [
      ['Google Workspace', 'Gmail, Calendar, Drive, Docs and Sheets'],
      ['WhatsApp', 'Messages, media and voice notes, via OpenWA or Meta Business Cloud'],
      ['Twenty CRM', 'Contacts, deals and pipeline'],
      ['Odoo 17 + VeriFactu', 'ERP and Spanish e-invoicing (AEAT)'],
      ['Mautic & n8n', 'Marketing campaigns and workflow automation'],
      ['Web & code', 'Fast browsing, web search and secure code sandboxes'],
      ['Agent teams', 'Swarm, side-by-side model comparison and CrewAI teams'],
      ['MCP', 'Connect any Model Context Protocol server']
    ],
    deployTitle: 'Deployment: SaaS, on-premise or hybrid AI',
    deploy: [
      ['☁️', 'SaaS', 'Managed in the cloud with fast commercial models. Nothing to install.'],
      ['🏢', 'On-premise, offline', 'Runs on your own server with local open-source models. No data leaves your network.'],
      ['🔀', 'Hybrid', 'Local models plus the cloud providers you allow. Every outbound connection is declared and can require approval.']
    ],
    securityTitle: 'Security and data privacy by default',
    security: [
      'Tools run only with each user\'s own credentials',
      'Per-user, expiring links for generated files',
      'Fail-closed authentication and token revocation',
      'Network guard that logs or blocks every outbound connection',
      'Data export compatible with the Data Transfer Project'
    ],
    noteTitle: 'Current status',
    note: 'Capibara6 is in a closed beta with testers. Some integrations are still being hardened. Want to try it with your team? Get in touch.'
  },
  es: {
    seoTitle: 'Capibara6: agentes de IA para empresas',
    seoDescription: 'Agentes de IA para empresas que gestionan correo, agenda, CRM, facturación con VeriFactu y WhatsApp desde un solo chat. SaaS, on-premise o híbrido.',
    keywords: ['agentes de IA para empresas', 'automatización con IA', 'IA para pymes', 'asistente de IA para WhatsApp', 'IA para CRM', 'facturación VeriFactu', 'IA on-premise', 'Capibara6'],
    title: 'Capibara6',
    tagline: 'Agentes de IA que automatizan el trabajo real de tu empresa',
    subtitle: 'Un solo chat que envía correos, agenda reuniones, actualiza tu CRM, emite facturas con VeriFactu, atiende a tus clientes por WhatsApp y prepara informes. Cada respuesta se basa en el resultado real de las herramientas, nunca en lo que imagina el modelo.',
    status: 'Beta cerrada con testers',
    ctaWebsite: 'Visitar capibara6.com',
    cta: 'Solicitar acceso a la beta',
    ctaDocs: 'Ver documentación',
    stats: [
      ['94', 'herramientas que puede usar'],
      ['30+', 'integraciones'],
      ['1', 'espacio aislado por usuario'],
      ['3', 'formas de desplegarlo']
    ],
    videosTitle: 'La plataforma de agentes de IA en acción',
    videos: [
      ['demo', 'Capibara6 en acción: dos peticiones en paralelo con su progreso, la respuesta y el plan verificable', 'En 18 segundos: pides un informe y un resumen a la vez, ves avanzar cada uno paso a paso y abres el plan para comprobar qué se hizo.'],
      ['importar-historial', 'Importar el historial de ChatGPT desde Integraciones: vista previa, preferencias detectadas e importación', 'Trae tu historial de ChatGPT, Claude o Gemini: Capibara6 te enseña las conversaciones y preferencias que ha encontrado, eliges qué recordar y desde ese momento lo tiene en cuenta.']
    ],
    pillarsTitle: 'Por qué elegir Capibara6 para automatizar con IA',
    pillars: [
      ['🧭', 'Respuestas ancladas a la realidad', 'Cada mensaje se convierte en un plan verificable (intención → plan → capacidad → artefacto → evento). Lo que ves sale del resultado real de la herramienta, y cada respuesta lleva un plan que puedes abrir y preguntar "¿por qué hiciste eso?".'],
      ['🔐', 'Tu propio espacio aislado', 'Cada usuario tiene su propia base de conocimiento, instancia de automatización, base de datos del ERP, acceso al CRM, credenciales, documentos y memoria. Nada pasa de un usuario a otro.'],
      ['🧠', 'Aprende cómo trabajas', 'Una memoria auditable recuerda tus preferencias entre sesiones, con su origen completo, y descarta todo lo que parezca una credencial.'],
      ['🔁', 'Nunca depende de un único proveedor', 'El planificador cambia automáticamente entre varios proveedores de modelos, en la nube o locales, cuando uno está saturado o caído.'],
      ['📊', 'Paneles en lenguaje natural', 'Pide "pon mi bandeja de WhatsApp arriba" y obtienes un panel en vivo conectado a una herramienta real.'],
      ['📄', 'Todo lo que crea, a mano', 'Gráficos, PDFs, documentos Word y audios se guardan, se indexan y se encuentran preguntando en lenguaje natural.']
    ],
    toolsTitle: 'Integraciones con las herramientas que ya usa tu empresa',
    tools: [
      ['Google Workspace', 'Gmail, Calendar, Drive, Docs y Sheets'],
      ['WhatsApp', 'Mensajes, archivos y notas de voz, con OpenWA o Meta Business Cloud'],
      ['Twenty CRM', 'Contactos, oportunidades y pipeline'],
      ['Odoo 17 + VeriFactu', 'ERP y facturación electrónica (AEAT)'],
      ['Mautic y n8n', 'Campañas de marketing y automatización de flujos'],
      ['Web y código', 'Navegación rápida, búsqueda web y entornos seguros para ejecutar código'],
      ['Equipos de agentes', 'Swarm, comparación de modelos lado a lado y equipos CrewAI'],
      ['MCP', 'Conecta cualquier servidor Model Context Protocol']
    ],
    deployTitle: 'Despliegue SaaS, on-premise o híbrido',
    deploy: [
      ['☁️', 'SaaS', 'Gestionado en la nube con modelos comerciales rápidos. Sin instalar nada.'],
      ['🏢', 'On-premise sin conexión', 'En tu propio servidor con modelos open source locales. Ningún dato sale de tu red.'],
      ['🔀', 'Híbrido', 'Modelos locales más los proveedores en la nube que autorices. Cada conexión saliente está declarada y puede requerir aprobación.']
    ],
    securityTitle: 'Seguridad y privacidad de los datos por defecto',
    security: [
      'Las herramientas solo usan las credenciales de cada usuario',
      'Enlaces personales y con caducidad para los archivos generados',
      'Autenticación que falla cerrada y revocación de tokens',
      'Control de red que registra o bloquea cada conexión saliente',
      'Exportación de datos compatible con el Data Transfer Project'
    ],
    noteTitle: 'Estado actual',
    note: 'Capibara6 está en beta cerrada con testers. Algunas integraciones se siguen afinando. ¿Quieres probarlo con tu equipo? Escríbenos.'
  }
};

const Capibara6 = () => {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <>
      <SEO
        title={c.seoTitle}
        description={c.seoDescription}
        keywords={c.keywords}
        lang={language}
      />
      <div className="px-6 pt-24 pb-32 min-h-screen">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="inline-block mb-6 px-4 py-2 text-sm rounded-full border border-green-500/40 bg-green-900/20 text-green-200">{c.status}</p>
            <h1 className="mb-6 font-light">
              <span className="block mb-4 text-5xl md:text-6xl">{c.title}</span>
              <span className="block text-2xl text-purple-200 md:text-3xl">{c.tagline}</span>
            </h1>
            <p className="mb-10 max-w-4xl text-xl leading-relaxed text-gray-300">{c.subtitle}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="https://capibara6.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-center rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all">
                {c.ctaWebsite} ↗
              </a>
              <Link to="/contact#formulario" className="px-6 py-3 text-center rounded-lg border-2 border-purple-600 hover:bg-purple-900/30 transition-all">
                {c.cta}
              </Link>
              <a href="https://github.com/anachroni-co/capibara6-docs" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-center rounded-lg border-2 border-purple-600 hover:bg-purple-900/30 transition-all">
                {c.ctaDocs} ↗
              </a>
            </div>
          </motion.div>

          <motion.section {...fadeUp()} className="mt-20 grid gap-6 grid-cols-2 md:grid-cols-4">
            {c.stats.map(([value, label]) => (
              <div key={label} className={`${card} text-center`}>
                <div className="mb-2 text-4xl font-light text-purple-300">{value}</div>
                <div className="text-gray-300">{label}</div>
              </div>
            ))}
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.videosTitle}</h2>
            <div className="grid gap-8 lg:grid-cols-2">
              {c.videos.map(([file, alt, caption]) => (
                <figure key={file} className={card}>
                  <video
                    className="w-full rounded-lg border border-purple-500/20"
                    autoPlay muted loop playsInline preload="metadata"
                    poster={`/videos/capibara6/${file}-poster.jpg`}
                    aria-label={alt}
                  >
                    <source src={`/videos/capibara6/${file}.webm`} type="video/webm" />
                    <source src={`/videos/capibara6/${file}.mp4`} type="video/mp4" />
                  </video>
                  <figcaption className="mt-4 text-gray-300">{caption}</figcaption>
                </figure>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.pillarsTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.pillars.map(([icon, title, desc], i) => (
                <motion.div key={title} {...fadeUp(i * 0.04)} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-3 text-xl font-light">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.toolsTitle}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.tools.map(([name, desc]) => (
                <div key={name} className={card}>
                  <h3 className="mb-2 text-lg font-light text-white">{name}</h3>
                  <p className="text-sm text-gray-300">{desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-10 text-3xl font-light md:text-4xl">{c.deployTitle}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {c.deploy.map(([icon, title, desc]) => (
                <div key={title} className={card}>
                  <Icon name={icon} className="mb-4" />
                  <h3 className="mb-2 text-xl font-light">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fadeUp()} className="mt-24">
            <h2 className="mb-8 text-3xl font-light md:text-4xl">{c.securityTitle}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {c.security.map(item => (
                <li key={item} className={`${card} flex items-center gap-3`}>
                  <Icon name="✓" size="sm" />
                  <span className="text-gray-200">{item}</span>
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

export default Capibara6;
