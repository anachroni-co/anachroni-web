export const translations = {
  en: {
    navigation: {
      models: 'CapibaraGPT',
      architecture: 'Architecture',
      experimentalLayers: 'Layers',
      alignment: 'Alignment',
      team: 'Team',
      contact: 'Contact',
      requestDemo: 'Request a demo',
      sustainability: 'Sustainability',
      hybrid: 'Quantum',
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    },
    home: {
      title: 'AI Models Designed for Your Specific Tasks',
      subtitle: 'Anachroni designs and trains custom AI models optimized for your specific needs. We use the best curated datasets and the most optimized open-source models.',
      exploreModels: 'Discover Capibara6',
      getAccess: 'Request a Capibara6 demo',
      services: {
        title: 'What We Do',
        items: [
          {
            title: 'Custom Model Design',
            description: 'We design AI models tailored to your specific use cases and requirements.',
            icon: '🎯'
          },
          {
            title: 'Specialized Training',
            description: 'We train models for specific tasks using advanced techniques and optimized architectures.',
            icon: '⚡'
          },
          {
            title: 'Curated Datasets',
            description: 'We use the best curated and validated datasets to ensure quality and reliability.',
            icon: '📊'
          },
          {
            title: 'Open-Source Optimization',
            description: 'We leverage and optimize the most advanced open-source models for maximum efficiency.',
            icon: '🔧'
          }
        ]
      },
      whyAnachroni: {
        title: 'Why Choose Anachroni',
        items: [
          {
            title: 'Task-Specific Expertise',
            description: 'Models optimized for your exact requirements, not generic solutions',
            icon: '🎨'
          },
          {
            title: 'Quality Datasets',
            description: 'Carefully curated and validated data for superior model performance',
            icon: '✨'
          },
          {
            title: 'Solid Open-Source Foundations',
            description: 'Built on cutting-edge open-source foundations with proprietary optimizations',
            icon: '🚀'
          },
          {
            title: 'Efficient & Sustainable',
            description: 'CPU-first models that train and run without GPUs, cutting hardware and energy costs',
            icon: '🌱'
          }
        ]
      },
      products: {
        title: "Our Products",
        subtitle: "Two products from the same team: a commercial platform for businesses and the open-source model behind our research.",
        items: [
          {
            name: "Capibara6",
            badge: "Commercial product · Closed beta",
            tagline: "AI agents that do real work for your business",
            description: "One chat connected to 94 tools across Google Workspace, WhatsApp, CRM, ERP with e-invoicing and marketing automation. Answers anchored to real results, an isolated workspace per user, and SaaS, on-premise or hybrid deployment.",
            cta: "Discover Capibara6",
            link: "https://capibara6.com"
          },
          {
            name: "CapibaraGPT",
            badge: "Foundation model · Open source",
            tagline: "Our open-source foundation model for research",
            description: "Compact models with Think-Anywhere reasoning, CPU-first training and inference, and a curated multilingual corpus of ~1.1B tokens in Galician, Spanish, Portuguese and English.",
            cta: "Explore CapibaraGPT",
            link: "/models"
          }
        ]
      },
      portfolio: {
        title: "Projects in development",
        subtitle: "R&D lines we are building today, from language models to operating systems, aerospace and industry.",
        items: [
          {
            name: "QMamba-R",
            area: "Quantum · Hybrid computing",
            status: "In preparation",
            link: "/hybrid-computing",
            cta: "See the project",
            description: "A hybrid quantum-classical architecture that combines state-space models with a neutral-atom quantum processor on EuroHPC infrastructure, applied to plasma stability in nuclear fusion."
          },
          {
            name: "Capibara Slim",
            area: "AI · Foundation model",
            status: "In development",
            description: "The production branch of CapibaraGPT v3: a lean JAX/Flax stack optimised for TPU v5 training, with GPU and CPU fallbacks, Think-Anywhere reasoning, INT8/INT4 quantisation, built-in RAG and input/output safety filters."
          },
          {
            name: "CUNCA-Hybrid",
            area: "AI · Galician language",
            status: "In development",
            link: "https://github.com/anachroni-co/cunca",
            cta: "View on GitHub",
            description: "A hybrid Mamba-Transformer language model specialised in Galician and low-resource Romance languages. QLoRA fine-tuning, a 12-task benchmark in Galician, Portuguese and Spanish, and sector demos for public administration, Industry 4.0 and digital health."
          },
          {
            name: "Regolith",
            area: "Aerospace · Simulation",
            status: "In development",
            description: "An orbital mechanics simulator written in Ada 2022 with real-time 3D visualisation and a browser-based mission control dashboard: real satellites from NORAD data, SGP4 propagation and a spacecraft with dual propulsion and avionics."
          },
          {
            name: "Anachroni OS",
            area: "Systems · Security",
            status: "Early development",
            description: "A high-security Linux distribution built on declarative NixOS and Hyprland, free software only, with an embedded local AI and no telemetry. The assistant acts through verifiable capabilities and asks for human approval before every action with side effects."
          },
          {
            name: "Capibara SCMLight",
            area: "Industry · Winemaking",
            status: "In development",
            description: "A local-first cognitive infrastructure that governs AI use in production environments. Its first application, SCMLight Pro, monitors wineries in real time (temperature, pH, density, CO₂) with self-retraining models and on-premise deployment."
          },
          {
            name: "AI-driven Jet Engine Design",
            area: "Aerospace · Engineering",
            status: "Proof of concept",
            description: "Computational design of laser-sintered superalloy components and engines for private aviation. Uncertainty-aware AI surrogates replace hours of simulation with milliseconds of inference, while a high-fidelity solver always certifies the final design."
          }
        ]
      }
    },
    models: {
      title: 'CapibaraGPT v3',
      subtitle: 'Our open-source foundation model: compact language models that reason exactly where it matters, search only when they need to, run on ordinary CPUs and turn their own use into training data.'
    },
    architecture: {
      title: 'Architecture',
      subtitle: 'CapibaraGPT v3 is a modular Python stack built around a native hybrid SSM + attention backbone, covering the full model lifecycle: data pipelines, training, inference and evaluation, on CPU, GPU or TPU from a single codebase.'
    },
    alignment: {
      title: 'Alignment & Safety',
      subtitle: 'We build AI that is honest about what it knows. CapibaraGPT v3 verifies its inputs and outputs, flags uncertainty instead of guessing, checks facts and is trained to balance helpfulness, harmlessness and honesty.'
    },
    team: {
      title: 'Our Team & Backing',
      subtitle: 'We are a Spanish deep-tech startup that designs and trains AI models for specific tasks, built on curated datasets and the best open-source models. Our team combines expertise in machine learning, neuroscience, philosophy, and embedded systems.',
      foundersTitle: 'Founders',
      founderRole: 'Co-founder',
      backingTitle: 'Support & recognition',
      achievements: [
        {
          title: 'Part of Google for Startups',
          description: 'Selected for support through Google\'s global startup acceleration program.',
          icon: 'google-logo.png'
        },
        {
          title: 'Recognized by the Spanish Government',
          description: 'Selected for the AI Sandbox initiative by the Secretary of State for Digitalization and AI.',
          icon: 'spanish-government-logo.png'
        },
        {
          title: 'Funded by ENISA',
          description: 'Backed by Spain\'s National Innovation Company (ENISA) for high-impact technology.',
          icon: 'enisa-logo.png'
        },
        {
          title: 'Supported by Xunta de Galicia',
          description: 'With regional co-financing and institutional support for innovation and R&D.',
          icon: 'xunta-logo.png'
        }
      ],
      mission: 'We believe in building AI that is aligned not only with human values, but also with public interest and democratic transparency.'
    },
    contact: {
      title: "Try Capibara6 in your company",
      seoDescription: "Request a Capibara6 demo with your own use case: AI agents for email, CRM, invoicing and WhatsApp, deployed as SaaS, on-premise or hybrid.",
      subtitle: "We are opening Capibara6 to a small number of companies that want to use it on real work. Tell us what you need and we will prepare a demo with your own use case.",
      whoTitle: "Who this is for",
      whoPoints: [
        "Companies that want to put AI agents to work on real tasks: email, calendar, CRM, invoicing, WhatsApp or reports",
        "Teams with a concrete use case and someone who can test it during the beta",
        "Organisations that need SaaS, on-premise or hybrid deployment with their data under control"
      ],
      includesTitle: "What the demo includes",
      includes: [
        "A 30–45 minute session with the team that builds Capibara6",
        "Your use case running on your tools, not a generic presentation",
        "A proposal for a pilot if it fits: scope, deployment and timeline"
      ],
      form: {
        title: "Request a demo",
        name: "Name",
        email: "Work email",
        company: "Company",
        role: "Your role",
        size: "Company size",
        sizes: ["1–10 people", "11–50 people", "51–250 people", "More than 250"],
        useCase: "What would you like Capibara6 to do in your company?",
        useCasePlaceholder: "E.g. answer customer WhatsApp messages and log opportunities in our CRM",
        tools: "Tools you use today (optional)",
        toolsPlaceholder: "Google Workspace, Microsoft 365, HubSpot, Odoo…",
        deployment: "Preferred deployment",
        deployments: ["SaaS (cloud)", "On-premise", "Hybrid", "Not sure yet"],
        timeline: "When would you like to start?",
        timelines: ["This month", "In 1–3 months", "Just exploring"],
        select: "Select…",
        consent: "I agree that Anachroni will use these details to contact me about Capibara6.",
        submit: "Request demo",
        sending: "Sending...",
        success: "Thank you! We will review your request and get back to you within two working days.",
        error: "There was an error sending your request. Please try again or write to info@anachroni.co."
      },
      otherContact: "For anything else, write to"
    },
    footer: {
      copyright: 'Copyleft 2024–2027 Anachroni',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy'
    },
    experimentalLayers: {
      title: 'Layers & Submodels',
      subtitle: 'CapibaraGPT v3 is modular: layers and specialized submodels can be combined to build architectures for each task. This is what the repository contains today, from the native hybrid backbone to early research modules.'
    },
    sustainability: {
      title: 'Sustainability & Efficiency',
      subtitle: 'Efficient AI is sustainable AI. We design models that need less hardware, less energy and fewer tokens to do the job.'
    }
  },
  es: {
    navigation: {
      models: 'CapibaraGPT',
      architecture: 'Arquitectura',
      experimentalLayers: 'Capas',
      alignment: 'Alineamiento',
      team: 'Equipo',
      contact: 'Contacto',
      requestDemo: 'Solicitar demo',
      sustainability: 'Sostenibilidad',
      hybrid: 'Cuántica',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú'
    },
    home: {
      title: 'Modelos de IA Diseñados para tus Tareas Específicas',
      subtitle: 'Anachroni diseña y entrena modelos de IA personalizados optimizados para tus necesidades específicas. Usamos los mejores datasets curados y los modelos open-source más optimizados.',
      exploreModels: 'Descubre Capibara6',
      getAccess: 'Solicitar demo de Capibara6',
      services: {
        title: 'Qué Hacemos',
        items: [
          {
            title: 'Diseño de Modelos Personalizados',
            description: 'Diseñamos modelos de IA adaptados a tus casos de uso y requisitos específicos.',
            icon: '🎯'
          },
          {
            title: 'Entrenamiento Especializado',
            description: 'Entrenamos modelos para tareas específicas usando técnicas avanzadas y arquitecturas optimizadas.',
            icon: '⚡'
          },
          {
            title: 'Datasets Curados',
            description: 'Usamos los mejores datasets curados y validados para asegurar calidad y confiabilidad.',
            icon: '📊'
          },
          {
            title: 'Optimización Open-Source',
            description: 'Aprovechamos y optimizamos los modelos open-source más avanzados para máxima eficiencia.',
            icon: '🔧'
          }
        ]
      },
      whyAnachroni: {
        title: 'Por Qué Elegir Anachroni',
        items: [
          {
            title: 'Experiencia Específica por Tarea',
            description: 'Modelos optimizados para tus requisitos exactos, no soluciones genéricas',
            icon: '🎨'
          },
          {
            title: 'Datasets de Calidad',
            description: 'Datos cuidadosamente curados y validados para rendimiento superior del modelo',
            icon: '✨'
          },
          {
            title: 'Bases open source sólidas',
            description: 'Construido sobre fundamentos open-source de vanguardia con optimizaciones propietarias',
            icon: '🚀'
          },
          {
            title: 'Eficiente y Sostenible',
            description: 'Modelos pensados para CPU que se entrenan y ejecutan sin GPU, reduciendo costes de hardware y energía',
            icon: '🌱'
          }
        ]
      },
      products: {
        title: "Nuestros productos",
        subtitle: "Dos productos del mismo equipo: una plataforma comercial para empresas y el modelo open source que sostiene nuestra investigación.",
        items: [
          {
            name: "Capibara6",
            badge: "Producto comercial · Beta cerrada",
            tagline: "Agentes de IA que hacen trabajo real para tu empresa",
            description: "Un solo chat conectado a 94 herramientas: Google Workspace, WhatsApp, CRM, ERP con facturación electrónica y automatización de marketing. Respuestas basadas en resultados reales, un espacio aislado por usuario y despliegue SaaS, on-premise o híbrido.",
            cta: "Descubre Capibara6",
            link: "https://capibara6.com"
          },
          {
            name: "CapibaraGPT",
            badge: "Modelo fundacional · Open source",
            tagline: "Nuestro modelo fundacional open source para investigación",
            description: "Modelos compactos con razonamiento Think-Anywhere, entrenamiento e inferencia pensados para CPU y un corpus multilingüe curado de ~1.100 millones de tokens en gallego, español, portugués e inglés.",
            cta: "Explora CapibaraGPT",
            link: "/models"
          }
        ]
      },
      portfolio: {
        title: "Proyectos en desarrollo",
        subtitle: "Líneas de I+D que estamos construyendo hoy: de modelos de lenguaje a sistemas operativos, aeroespacial e industria.",
        items: [
          {
            name: "QMamba-R",
            area: "Cuántica · Computación híbrida",
            status: "En preparación",
            link: "/hybrid-computing",
            cta: "Ver el proyecto",
            description: "Una arquitectura híbrida cuántico-clásica que combina modelos de espacio de estados con un procesador cuántico de átomos neutros sobre infraestructura EuroHPC, aplicada a la estabilidad del plasma en fusión nuclear."
          },
          {
            name: "Capibara Slim",
            area: "IA · Modelo fundacional",
            status: "En desarrollo",
            description: "La rama de producción de CapibaraGPT v3: una plataforma JAX/Flax ligera optimizada para entrenar en TPU v5, con alternativas en GPU y CPU, razonamiento Think-Anywhere, cuantización INT8/INT4, RAG integrado y filtros de seguridad de entrada y salida."
          },
          {
            name: "CUNCA-Hybrid",
            area: "IA · Lengua gallega",
            status: "En desarrollo",
            link: "https://github.com/anachroni-co/cunca",
            cta: "Ver en GitHub",
            description: "Modelo de lenguaje híbrido Mamba-Transformer especializado en gallego y lenguas romances con pocos recursos. Ajuste fino con QLoRA, un benchmark de 12 tareas en gallego, portugués y español, y demos sectoriales para administración pública, Industria 4.0 y salud digital."
          },
          {
            name: "Regolith",
            area: "Aeroespacial · Simulación",
            status: "En desarrollo",
            description: "Simulador de mecánica orbital escrito en Ada 2022 con visualización 3D en tiempo real y un panel de control de misión en el navegador: satélites reales con datos de NORAD, propagación SGP4 y una nave con propulsión dual y aviónica."
          },
          {
            name: "Anachroni OS",
            area: "Sistemas · Seguridad",
            status: "Desarrollo temprano",
            description: "Distribución Linux de alta seguridad sobre NixOS declarativo y Hyprland, solo con software libre, con IA local integrada y sin telemetría. El asistente actúa mediante capacidades verificables y pide aprobación humana antes de cada acción con efectos."
          },
          {
            name: "Capibara SCMLight",
            area: "Industria · Enología",
            status: "En desarrollo",
            description: "Infraestructura cognitiva local-first que gobierna el uso de la IA en entornos productivos. Su primera aplicación, SCMLight Pro, monitoriza bodegas en tiempo real (temperatura, pH, densidad, CO₂) con modelos que se reentrenan solos y despliegue on-premise."
          },
          {
            name: "AI-driven Jet Engine Design",
            area: "Aeroespacial · Ingeniería",
            status: "Prueba de concepto",
            description: "Diseño computacional de componentes y motores de aviación privada fabricados por sinterizado láser en superaleaciones. Modelos sustitutos de IA conscientes de su incertidumbre cambian horas de simulación por milisegundos, y un solver de alta fidelidad certifica siempre el diseño final."
          }
        ]
      }
    },
    models: {
      title: 'CapibaraGPT v3',
      subtitle: 'Nuestro modelo fundacional open source: modelos de lenguaje compactos que razonan justo donde hace falta, buscan solo cuando lo necesitan, funcionan en CPUs normales y convierten su propio uso en datos de entrenamiento.'
    },
    architecture: {
      title: 'Arquitectura',
      subtitle: 'CapibaraGPT v3 es una plataforma modular en Python construida alrededor de un backbone híbrido nativo SSM + atención, que cubre todo el ciclo de vida del modelo: datos, entrenamiento, inferencia y evaluación, en CPU, GPU o TPU con un mismo código.'
    },
    alignment: {
      title: 'Alineamiento y seguridad',
      subtitle: 'Construimos una IA honesta sobre lo que sabe. CapibaraGPT v3 verifica sus entradas y salidas, señala la incertidumbre en lugar de inventar, comprueba los hechos y se entrena para equilibrar utilidad, inocuidad y honestidad.'
    },
    team: {
      title: 'Nuestro equipo y apoyos',
      subtitle: 'Somos una startup deep-tech española que diseña y entrena modelos de IA para tareas específicas, a partir de datasets curados y de los mejores modelos open source. Nuestro equipo combina experiencia en aprendizaje automático, neurociencia, filosofía y sistemas embebidos.',
      foundersTitle: 'Fundadores',
      founderRole: 'Cofundador/a',
      backingTitle: 'Apoyos y reconocimientos',
      achievements: [
        {
          title: 'Parte de Google for Startups',
          description: 'Seleccionados para recibir apoyo a través del programa global de aceleración de startups de Google.',
          icon: 'google-logo.png'
        },
        {
          title: 'Reconocidos por el Gobierno Español',
          description: 'Seleccionados para la iniciativa AI Sandbox por la Secretaría de Estado de Digitalización e IA.',
          icon: 'spanish-government-logo.png'
        },
        {
          title: 'Financiados por ENISA',
          description: 'Respaldados por la Empresa Nacional de Innovación (ENISA) para tecnología de alto impacto.',
          icon: 'enisa-logo.png'
        },
        {
          title: 'Apoyados por Xunta de Galicia',
          description: 'Con cofinanciación regional y apoyo institucional para innovación e I+D.',
          icon: 'xunta-logo.png'
        }
      ],
      mission: 'Creemos en construir una IA que esté alineada no solo con los valores humanos, sino también con el interés público y la transparencia democrática.'
    },
    contact: {
      title: "Prueba Capibara6 en tu empresa",
      seoDescription: "Solicita una demo de Capibara6 con tu propio caso de uso: agentes de IA para correo, CRM, facturación y WhatsApp, en SaaS, on-premise o híbrido.",
      subtitle: "Estamos abriendo Capibara6 a un número reducido de empresas que quieran usarlo en trabajo real. Cuéntanos qué necesitas y preparamos una demo con tu propio caso de uso.",
      whoTitle: "Para quién es",
      whoPoints: [
        "Empresas que quieren poner agentes de IA a trabajar en tareas reales: correo, agenda, CRM, facturación, WhatsApp o informes",
        "Equipos con un caso de uso concreto y alguien que pueda probarlo durante la beta",
        "Organizaciones que necesitan despliegue SaaS, on-premise o híbrido con sus datos bajo control"
      ],
      includesTitle: "Qué incluye la demo",
      includes: [
        "Una sesión de 30–45 minutos con el equipo que desarrolla Capibara6",
        "Tu caso de uso funcionando sobre tus herramientas, no una presentación genérica",
        "Una propuesta de piloto si encaja: alcance, despliegue y plazos"
      ],
      form: {
        title: "Solicitar demo",
        name: "Nombre",
        email: "Correo de empresa",
        company: "Empresa",
        role: "Tu puesto",
        size: "Tamaño de la empresa",
        sizes: ["1–10 personas", "11–50 personas", "51–250 personas", "Más de 250"],
        useCase: "¿Qué te gustaría que Capibara6 hiciera en tu empresa?",
        useCasePlaceholder: "Ej.: responder los WhatsApp de clientes y registrar las oportunidades en nuestro CRM",
        tools: "Herramientas que usáis hoy (opcional)",
        toolsPlaceholder: "Google Workspace, Microsoft 365, HubSpot, Odoo…",
        deployment: "Despliegue preferido",
        deployments: ["SaaS (nube)", "On-premise", "Híbrido", "Aún no lo sé"],
        timeline: "¿Cuándo os gustaría empezar?",
        timelines: ["Este mes", "En 1–3 meses", "Solo estoy explorando"],
        select: "Selecciona…",
        consent: "Acepto que Anachroni use estos datos para contactarme sobre Capibara6.",
        submit: "Solicitar demo",
        sending: "Enviando...",
        success: "¡Gracias! Revisaremos tu solicitud y te responderemos en un máximo de dos días laborables.",
        error: "Hubo un error al enviar tu solicitud. Inténtalo de nuevo o escribe a info@anachroni.co."
      },
      otherContact: "Para cualquier otra consulta, escribe a"
    },
    footer: {
      copyright: 'Copyleft 2024–2027 Anachroni',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad'
    },
    experimentalLayers: {
      title: 'Capas y submodelos',
      subtitle: 'CapibaraGPT v3 es modular: capas y submodelos especializados se combinan para construir la arquitectura adecuada para cada tarea. Esto es lo que contiene hoy el repositorio, desde el backbone híbrido nativo hasta los módulos de investigación.'
    },
    sustainability: {
      title: 'Sostenibilidad y eficiencia',
      subtitle: 'Una IA eficiente es una IA sostenible. Diseñamos modelos que necesitan menos hardware, menos energía y menos tokens para hacer su trabajo.'
    }
  }
}; 