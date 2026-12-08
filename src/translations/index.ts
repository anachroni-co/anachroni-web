export const translations = {
  en: {
    navigation: {
      models: 'CapibaraGPT',
      architecture: 'Architecture',
      experimentalLayers: 'Layers',
      alignment: 'Alignment',
      team: 'Team',
      contact: 'Contact',
      investNow: 'Invest Now',
      sustainability: 'Sustainability'
    },
    home: {
      title: 'AI Models Designed for Your Specific Tasks',
      subtitle: 'Anachroni designs and trains custom AI models optimized for your specific needs. We use the best curated datasets and the most optimized open-source models.',
      exploreModels: 'Discover Capibara6',
      getAccess: 'Contact us',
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
      subtitle: 'Our open-source model stack for research and real-world use: compact language models that reason where it matters, run on ordinary CPUs and keep improving from their own interactions.'
    },
    architecture: {
      title: 'Architecture',
      subtitle: 'CapibaraGPT v3 is a modular Python stack covering the full model lifecycle: data pipelines, training, inference and evaluation, running on CPU, GPU or TPU from a single codebase.'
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
      title: "Contact & Investment",
      subtitle: "Join us in building efficient, honest AI models designed for specific tasks.",
      investment: {
        title: "Investment Opportunities",
        whyInvest: "Why Invest in Anachroni?",
        reasons: [
          "Capibara6, our commercial platform, already in closed beta with testers",
          "Part of Google for Startups program",
          "Backed by ENISA and Spanish Government",
          "Clear focus: compact, task-specific models that run on ordinary CPUs",
          "Open-source research stack with public metrics and backlog"
        ],
        getInTouch: "Get in Touch",
        contactText: "Interested in investing? Contact us to learn more about our investment opportunities and how you can be part of our journey.",
        taxBenefits: {
          title: "Tax Benefits",
          description: "Taxpayers can deduct 50% of the amounts paid during the period for the subscription of shares or participations in new or recently created companies. In addition to the temporary capital contribution, they can contribute their business or professional knowledge suitable for the development of the entity in which they invest, under the terms established in the investment agreement between the taxpayer and the entity.",
          maxDeduction: "The maximum deduction base will be 100,000 euros per year and will be made up of the acquisition value of the subscribed shares or participations.",
          foreignInvestors: "Under Spain's Startup Law (Ley 28/2022), certified emerging companies pay a reduced 15% corporate tax rate instead of the standard 25% during their first years, and the law simplifies residence procedures for international entrepreneurs and remote workers. Tax treatment depends on each investor's residence: please check with your tax adviser."
        },
        form: {
          title: "Contact Form",
          name: "Name",
          email: "Email",
          company: "Company",
          message: "Message",
          submit: "Send Message",
          sending: "Sending...",
          success: "Thank you for your interest! We'll get back to you soon.",
          error: "There was an error sending your message. Please try again."
        }
      },
      strategicFocus: {
        title: "Strategic Focus",
        points: [
          {
            title: "Research & Development",
            description: "Compact language models with hybrid state-space + attention architectures, CPU-first training and inference, and a multilingual focus on Galician, Spanish, Portuguese and English.",
            icon: "🔬"
          },
          {
            title: "Innovation",
            description: "Think-Anywhere reasoning, quantization, alignment, explicit uncertainty and models that improve from their own interactions.",
            icon: "💡"
          }
        ]
      },
      businessModel: {
        title: "Business Model",
        points: [
          {
            title: "Capibara6",
            description: "Access to our AI agent platform, as SaaS or deployed on-premise or hybrid in the client's infrastructure.",
            icon: "🦫"
          },
          {
            title: "Custom Models",
            description: "We design and train models for each client's specific tasks, on curated datasets and optimized open-source models.",
            icon: "💼"
          },
          {
            title: "Dual Licensing",
            description: "CapibaraGPT v3 is open for research, with commercial licenses for startups, enterprises and OEM deployment.",
            icon: "📊"
          }
        ]
      },
      industryAlliances: {
        title: "Target Sectors",
        points: [
          {
            title: "Robotics",
            description: "We are looking for partners in robotics, embedded systems and consumer electronics, where models must run on limited hardware.",
            icon: "🤖"
          },
          {
            title: "Integration",
            description: "Industrial automation, on-device assistants and private deployments that cannot depend on GPUs or external APIs.",
            icon: "🔄"
          }
        ]
      },
      mission: "Our mission: build efficient, honest AI for each task, and put it in the hands of those who build the future."
    },
    footer: {
      copyright: '© 2025 Anachroni',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      investmentInfo: 'Investment Info'
    },
    experimentalLayers: {
      title: 'Layers & Submodels',
      subtitle: 'CapibaraGPT v3 is modular: layers and specialized submodels can be combined to build architectures for each task. This is what the repository contains today, from the core hybrid stack to early research modules.'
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
      investNow: 'Invertir Ahora',
      sustainability: 'Sostenibilidad'
    },
    home: {
      title: 'Modelos de IA Diseñados para tus Tareas Específicas',
      subtitle: 'Anachroni diseña y entrena modelos de IA personalizados optimizados para tus necesidades específicas. Usamos los mejores datasets curados y los modelos open-source más optimizados.',
      exploreModels: 'Descubre Capibara6',
      getAccess: 'Contacta con nosotros',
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
      subtitle: 'Nuestra plataforma de modelos open source para investigación y uso real: modelos de lenguaje compactos que razonan donde importa, funcionan en CPUs normales y siguen mejorando a partir de sus propias interacciones.'
    },
    architecture: {
      title: 'Arquitectura',
      subtitle: 'CapibaraGPT v3 es una plataforma modular en Python que cubre todo el ciclo de vida del modelo: datos, entrenamiento, inferencia y evaluación, en CPU, GPU o TPU con un mismo código.'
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
      title: "Contacto e Inversión",
      subtitle: "Únete a nosotros para construir modelos de IA eficientes y honestos, diseñados para tareas concretas.",
      investment: {
        title: "Oportunidades de Inversión",
        whyInvest: "¿Por qué invertir en Anachroni?",
        reasons: [
          "Capibara6, nuestra plataforma comercial, ya en beta cerrada con testers",
          "Parte del programa Google for Startups",
          "Apoyados por ENISA y el Gobierno Español",
          "Enfoque claro: modelos compactos para tareas concretas que funcionan en CPUs normales",
          "Plataforma de investigación open source con métricas y backlog públicos"
        ],
        getInTouch: "Contacta con Nosotros",
        contactText: "¿Interesado en invertir? Contáctanos para conocer más sobre nuestras oportunidades de inversión y cómo puedes ser parte de nuestro viaje.",
        taxBenefits: {
          title: "Beneficios Fiscales",
          description: "Los contribuyentes podrán deducirse el 50% de las cantidades satisfechas en el período por la suscripción de acciones o participaciones en empresas de nueva o reciente creación, pudiendo además de la aportación temporal al capital, aportar sus conocimientos empresariales o profesionales adecuados para el desarrollo de la entidad en la que invierten en los términos que establezca el acuerdo de inversión entre el contribuyente y la entidad.",
          maxDeduction: "La base máxima de deducción será de 100.000 euros anuales y estará formada por el valor de adquisición de las acciones o participaciones suscritas.",
          foreignInvestors: "Con la Ley de Startups (Ley 28/2022), las empresas emergentes certificadas tributan al 15% en el Impuesto de Sociedades en lugar del 25% general durante sus primeros años, y la ley simplifica los trámites de residencia para emprendedores internacionales y teletrabajadores. El tratamiento fiscal depende de la residencia de cada inversor: consulta con tu asesor fiscal."
        },
        form: {
          title: "Formulario de Contacto",
          name: "Nombre",
          email: "Correo Electrónico",
          company: "Empresa",
          message: "Mensaje",
          submit: "Enviar Mensaje",
          sending: "Enviando...",
          success: "¡Gracias por tu interés! Te responderemos pronto.",
          error: "Hubo un error al enviar tu mensaje. Por favor, inténtalo de nuevo."
        }
      },
      strategicFocus: {
        title: "Enfoque Estratégico",
        points: [
          {
            title: "Investigación y Desarrollo",
            description: "Modelos de lenguaje compactos con arquitecturas híbridas de espacio de estados y atención, entrenamiento e inferencia en CPU y foco multilingüe en gallego, español, portugués e inglés.",
            icon: "🔬"
          },
          {
            title: "Innovación",
            description: "Razonamiento Think-Anywhere, cuantización, alineamiento, incertidumbre explícita y modelos que mejoran con sus propias interacciones.",
            icon: "💡"
          }
        ]
      },
      businessModel: {
        title: "Modelo de Negocio",
        points: [
          {
            title: "Capibara6",
            description: "Acceso a nuestra plataforma de agentes de IA, como SaaS o desplegada on-premise o en híbrido en la infraestructura del cliente.",
            icon: "🦫"
          },
          {
            title: "Modelos a medida",
            description: "Diseñamos y entrenamos modelos para las tareas concretas de cada cliente, con datasets curados y modelos open source optimizados.",
            icon: "💼"
          },
          {
            title: "Licencia dual",
            description: "CapibaraGPT v3 es abierto para investigación, con licencias comerciales para startups, empresas y despliegues OEM.",
            icon: "📊"
          }
        ]
      },
      industryAlliances: {
        title: "Sectores objetivo",
        points: [
          {
            title: "Robótica",
            description: "Buscamos socios en robótica, sistemas embebidos y electrónica de consumo, donde los modelos deben funcionar con hardware limitado.",
            icon: "🤖"
          },
          {
            title: "Integración",
            description: "Automatización industrial, asistentes en el propio dispositivo y despliegues privados que no pueden depender de GPUs ni de APIs externas.",
            icon: "🔄"
          }
        ]
      },
      mission: "Nuestra misión: construir IA eficiente y honesta para cada tarea, y ponerla en manos de quienes construyen el futuro."
    },
    footer: {
      copyright: '© 2025 Anachroni',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad',
      investmentInfo: 'Información de Inversión'
    },
    experimentalLayers: {
      title: 'Capas y submodelos',
      subtitle: 'CapibaraGPT v3 es modular: capas y submodelos especializados se combinan para construir la arquitectura adecuada para cada tarea. Esto es lo que contiene hoy el repositorio, desde la pila híbrida principal hasta los módulos de investigación.'
    },
    sustainability: {
      title: 'Sostenibilidad y eficiencia',
      subtitle: 'Una IA eficiente es una IA sostenible. Diseñamos modelos que necesitan menos hardware, menos energía y menos tokens para hacer su trabajo.'
    }
  }
}; 