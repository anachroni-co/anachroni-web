export const translations = {
  en: {
    navigation: {
      models: 'Models',
      architecture: 'Architecture',
      experimentalLayers: 'Experimental Layers',
      alignment: 'Alignment',
      team: 'Team',
      contact: 'Contact',
      investNow: 'Invest Now',
      sustainability: 'Sustainability'
    },
    home: {
      title: 'AI Models Designed for Your Specific Tasks',
      subtitle: 'Anachroni designs and trains custom AI models optimized for your specific needs. We use the best curated datasets and the most optimized open-source models.',
      exploreModels: 'Explore Models',
      getAccess: 'Get Access',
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
            title: 'Proven Technology',
            description: 'Built on cutting-edge open-source foundations with proprietary optimizations',
            icon: '🚀'
          },
          {
            title: 'Efficient & Sustainable',
            description: 'Up to 80% reduction in energy consumption and operational costs',
            icon: '🌱'
          }
        ]
      },
      ourModels: 'Our Models',
      modelsPreview: 'Meet the CapibaraGPT family - efficient AI models designed for embedded systems and edge devices',
      viewAllModels: 'View All Models'
    },
    models: {
      title: 'CapibaraGPT Models',
      subtitle: 'Our embedded AI models are designed for efficiency and performance, ranging from lightweight text processing to advanced multimodal capabilities.',
      exploreDetails: 'Explore details',
      model1B: {
        title: 'CapibaraGPT 1B',
        subtitle: 'Our lightweight text-only model optimized for embedded systems and edge devices.',
        keyFeatures: 'Key Features',
        useCases: 'Use Cases',
        features: [
          '1 billion parameters optimized for efficiency',
          'Perfect for mobile and embedded devices',
          'Ultra-low latency responses',
          'Minimal power consumption'
        ],
        cases: [
          'Mobile applications',
          'IoT devices',
          'Edge computing',
          'Real-time text processing'
        ],
        specs: {
          optimization: 'Optimization',
          optimizationDesc: 'Designed for edge devices and embedded hardware',
          latency: 'Latency',
          latencyDesc: 'Ultra-low response times',
          efficiency: 'Efficiency',
          efficiencyDesc: 'Minimal power and memory consumption',
          useCasesLabel: 'Use cases',
          useCasesDesc: 'Mobile apps, IoT and real-time text processing'
        }
      },
      model3B: {
        title: 'CapibaraGPT 3B',
        subtitle: 'Our balanced model offering advanced text processing capabilities with efficient resource usage.',
        keyFeatures: 'Key Features',
        useCases: 'Use Cases',
        features: [
          '3 billion parameters for enhanced performance',
          'Advanced text processing capabilities',
          'Improved context understanding',
          'Efficient memory usage'
        ],
        cases: [
          'Content generation',
          'Text analysis',
          'Document processing',
          'Language understanding'
        ],
        specs: {
          balance: 'Balance',
          balanceDesc: 'Strong performance with efficient resource usage',
          precision: 'Precision',
          precisionDesc: 'Improved context understanding',
          adaptability: 'Adaptability',
          adaptabilityDesc: 'Easy to fine-tune for specific tasks',
          useCasesLabel: 'Use cases',
          useCasesDesc: 'Content generation, text analysis and document processing'
        }
      },
      model9B: {
        title: 'CapibaraGPT 9B',
        subtitle: 'Our most advanced model with full multimodal capabilities and enhanced reasoning.',
        keyFeatures: 'Key Features',
        useCases: 'Use Cases',
        features: [
          '9 billion parameters for maximum performance',
          'Full multimodal capabilities',
          'Advanced image and text processing',
          'Enhanced reasoning capabilities'
        ],
        cases: [
          'Multimodal AI assistants',
          'Image understanding',
          'Complex reasoning tasks',
          'Advanced AI applications'
        ],
        specs: {
          power: 'Power',
          powerDesc: 'Our largest model for maximum performance',
          reasoning: 'Reasoning',
          reasoningDesc: 'Enhanced multi-step reasoning',
          creativity: 'Multimodality',
          creativityDesc: 'Joint understanding of images and text',
          useCasesLabel: 'Use cases',
          useCasesDesc: 'Multimodal assistants and complex reasoning tasks'
        }
      }
    },
    architecture: {
      title: 'Core Architecture: Technical Overview',
      subtitle: 'At the heart of CapibaraGPT lies a custom-optimized architecture built for edge and cloud environments. The core engine is designed to balance performance, modularity, and scalability with low memory and compute demands.'
    },
    alignment: {
      title: 'Ethical Alignment & Bias Reduction',
      subtitle: 'CapibaraGPT is built with a deep commitment to human-centered AI. From its foundation, the model integrates architectural safeguards and training protocols to ensure ethical behavior, fairness, and respect for universal human values.',
      methods: [
        {
          title: 'Ethics & Bias Filter Layer',
          description: 'A dedicated internal layer filters both inputs and outputs using a multilingual set of ethical rules grounded in:',
          items: [
            'The Universal Declaration of Human Rights',
            'UN Guidelines on AI and Labor',
            'The Humanistic AI Charter'
          ]
        },
        {
          title: 'Synthetic Language Compression',
          description: 'By converting inputs into a structured, symbolic format, CapibaraGPT minimizes cultural, racial, and gender-based linguistic ambiguity—reducing bias at the representational level.'
        },
        {
          title: 'Dual-Phase Validation',
          description: 'Inputs are checked before processing, and outputs are re-evaluated after generation to ensure they remain within ethical bounds and do not propagate harmful content.'
        },
        {
          title: 'Entropy & Ambiguity Detection',
          description: 'A specialized entropy module detects high-ambiguity regions in responses. In those cases, the model shifts into a reflective or questioning mode rather than making assumptions.'
        },
        {
          title: 'Transparent Ethical Design',
          description: 'Unlike black-box AI systems, CapibaraGPT makes its ethical filters explicit, modular, and auditable—allowing users and institutions to validate the model\'s behavior.'
        }
      ],
      values: [
        'Non-discriminatory',
        'Non-manipulative',
        'Respectful of cultural and individual differences',
        'Supportive of democratic and inclusive discourse'
      ]
    },
    team: {
      title: 'Our Team & Backing',
      subtitle: 'We are a Spanish deep-tech startup focused on ethical, efficient, and human-aligned artificial intelligence. Our team combines expertise in machine learning, neuroscience, philosophy, and embedded systems to build next-generation AI infrastructure for the real world.',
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
      subtitle: "Join us in building the future of ethical, efficient, and embedded AI.",
      investment: {
        title: "Investment Opportunities",
        whyInvest: "Why Invest in Anachroni?",
        reasons: [
          "Part of Google for Startups program",
          "Backed by ENISA and Spanish Government",
          "Clear market focus on embedded AI",
          "Proven technology with real-world applications"
        ],
        getInTouch: "Get in Touch",
        contactText: "Interested in investing? Contact us to learn more about our investment opportunities and how you can be part of our journey.",
        taxBenefits: {
          title: "Tax Benefits",
          description: "Taxpayers can deduct 50% of the amounts paid during the period for the subscription of shares or participations in new or recently created companies. In addition to the temporary capital contribution, they can contribute their business or professional knowledge suitable for the development of the entity in which they invest, under the terms established in the investment agreement between the taxpayer and the entity.",
          maxDeduction: "The maximum deduction base will be 100,000 euros per year and will be made up of the acquisition value of the subscribed shares or participations.",
          foreignInvestors: "Foreign investors can benefit from Spain's Startup Law (Ley de Startups), which offers special tax benefits and simplified procedures for international investment in Spanish startups. This includes a reduced corporate tax rate of 15% (compared to the standard 25%) and a special visa program for international investors and entrepreneurs."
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
            description: "Advanced, state-space-based neural architectures optimized for edge computing, robotics, and multimodal interaction.",
            icon: "🔬"
          },
          {
            title: "Innovation",
            description: "Continuous innovation in compression, alignment, uncertainty modeling, and long-context reasoning.",
            icon: "💡"
          }
        ]
      },
      businessModel: {
        title: "Business Model",
        points: [
          {
            title: "Licensing Model",
            description: "We develop the technology — our partners commercialize it.",
            icon: "💼"
          },
          {
            title: "Flexible Tiers",
            description: "Flexible licensing tiers for startups, enterprise, and OEM deployment.",
            icon: "📊"
          }
        ]
      },
      industryAlliances: {
        title: "Industry Alliances",
        points: [
          {
            title: "Robotics",
            description: "Strategic alliances with companies in robotics, embedded systems, and consumer electronics.",
            icon: "🤖"
          },
          {
            title: "Integration",
            description: "Integration with humanoid robots, smart industrial automation systems, and personalized AI assistants.",
            icon: "🔄"
          }
        ]
      },
      mission: "Our mission is clear: build ethical intelligence, then license it to those who build the future."
    },
    footer: {
      copyright: '© 2025 Anachroni',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      investmentInfo: 'Investment Info'
    },
    experimentalLayers: {
      title: 'Experimental Layers & Submodels in CapibaraGPT',
      subtitle: 'CapibaraGPT integrates a modular system of experimental layers and submodels designed to maximize intelligence, coherence, and performance even on resource-limited devices.',
      layers: {
        title: '🧠 Experimental Layers',
        items: [
          {
            name: 'Platonic Layer',
            description: 'Captures abstract reasoning and idealized forms for higher-order conceptualization.'
          },
          {
            name: 'Ockham Layer',
            description: 'Selects the simplest, most probable hypotheses to reduce cognitive load and improve efficiency.'
          },
          {
            name: 'Ethics & Bias Filter',
            description: 'Filters prompts and responses based on universal ethical principles and humanist alignment.'
          },
          {
            name: 'Synthetic Consciousness Layer',
            description: 'Adds structured perception, simulated introspection, and coherence management across tasks.'
          },
          {
            name: 'MoaI Layer',
            description: 'Enables deep integration of multimodal inputs (text, image, audio) using interaction matrices.'
          },
          {
            name: 'PxByEmbed Layer',
            description: 'Fuses pixel and byte-level inputs into unified embeddings for robust multimodal reasoning.'
          },
          {
            name: 'State-Space Fusion Layer',
            description: 'Leverages state-space dynamics (e.g. Mamba) for low-memory, long-context processing.'
          },
          {
            name: 'Uncertainty Layer',
            description: 'Estimates confidence using Bayesian Dropout, Monte Carlo inference and ensemble techniques.'
          },
          {
            name: 'Goal Decomposer (PlaneadorTareas)',
            description: 'Translates complex objectives into actionable subgoals, dynamically adapting to the environment.'
          },
          {
            name: 'RAG Selector Core',
            description: 'Retrieves relevant information on-the-fly to boost factual grounding via vector memory.'
          },
          {
            name: 'OckhamEthicsSynth Layer',
            description: 'Merges simplicity, self-checks, and ethical filters into a unified reasoning layer.'
          }
        ]
      },
      submodels: {
        title: '🧬 Specialized Submodels',
        items: [
          {
            name: 'AlephTILDESubmodel',
            description: 'Combines logic rule learning (Aleph) and decision trees (TILDE) with attention-based selection.'
          },
          {
            name: 'DeepProbLog Submodel',
            description: 'Merges neural and symbolic reasoning through probabilistic logic programming.'
          },
          {
            name: 'Dna_Capibara',
            description: 'Optimized for genomics, integrating Kalman Filters, EM algorithms, and hierarchical Bayes.'
          },
          {
            name: 'CapibaraByte',
            description: 'Token-free submodel operating directly on byte sequences for universal compression and speed.'
          },
          {
            name: 'CapibaraQuantum (Training Only)',
            description: 'Uses passive quantum optimization for pruning, sparsity, and expert routing during training.'
          },
          {
            name: 'MetaBAMDP Layer',
            description: 'Supports adaptive decision-making under uncertainty using Bayesian Adaptive MDPs.'
          },
          {
            name: 'Mixture-of-Rookies',
            description: 'A lightweight Mixture-of-Experts (MoE) system optimized for sparse activation and quantization.'
          }
        ]
      },
      footer: 'All components are contextually activated by the ScoringContextualActivationModule, enabling real-time optimization of task performance and resource usage.'
    },
    sustainability: {
      title: 'Sustainability & Efficiency',
      subtitle: 'Committed to energy efficiency and environmental sustainability in AI development',
      metrics: {
        water: {
          title: 'Water',
          standard: '~300 litros',
          optimized: '~50 litros',
          savings: '83% ↓',
          description: 'Per 1M inferences (AWS GPU vs Axion + Google cooling)'
        },
        electricity: {
          title: 'Electricity',
          standard: '~0.005 W/token',
          optimized: '~0.001 W/token',
          savings: '80% ↓',
          description: 'Consumo por token inferido (GPU vs Axion)'
        },
        inference: {
          title: 'Inference Cost',
          standard: '$0.10',
          optimized: '$0.03',
          savings: '70% ↓',
          description: 'Per 1M tokens (GPU A100 vs Axion + quantización 8-bit)'
        },
        training: {
          title: 'Training Cost',
          standard: '$0.0025',
          optimized: '$0.0012',
          savings: '52% ↓',
          description: 'Per 1M parameters (GPU A100 vs TPU v6)'
        }
      },
      optimizations: {
        training: {
          title: 'Training on TPU v6',
          items: [
            'Performance/Price: 50% more efficient than GPUs in transformers',
            'BF16/TF32 native: Reduces training time and energy',
            'Demonstrated savings: $2,500 vs $5,200 for 1B parameters',
            '100% renewable energy in Google Cloud'
          ]
        },
        inference: {
          title: 'Inference on Axion',
          items: [
            '60% less energy than x86 for inference',
            '8-bit quantization: Reduces computational cost by 70%',
            'Better horizontal scalability for massive inference',
            'Ideal for public APIs and high volume'
          ]
        },
        impact: {
          title: 'Environmental Impact',
          items: [
            'CO₂: 12kg vs 45kg per 1M inferences',
            'Water: 5L vs 20L per hour of operation',
            'Efficient cooling in data centers',
            'Strategic location in cold regions'
          ]
        }
      },
      scenarios: {
        ideal: {
          title: 'Ideal Cases',
          items: [
            'Medium-sized models (1B-50B parameters)',
            'High-volume/low-latency inference',
            'Public APIs with stable traffic',
            'Companies with ESG commitment'
          ]
        },
        limitations: {
          title: 'Limitations',
          items: [
            'Real-time inference for LLMs >200B',
            'Continuous fine-tuning intensification',
            'Applications requiring ultra low latency',
            'Models needing constant updates'
          ]
        },
        savings: {
          title: 'Total Savings',
          items: [
            'Training: $42,000 vs $90,000 (50B model)',
            'Inference: $300 vs $1,200 (1M req/month)',
            'Annual total: ~$45,600 vs ~$104,400',
            'Total savings: 56% with TPU v6 + Axion'
          ]
        }
      }
    }
  },
  es: {
    navigation: {
      models: 'Modelos',
      architecture: 'Arquitectura',
      experimentalLayers: 'Capas Experimentales',
      alignment: 'Alineamiento',
      team: 'Equipo',
      contact: 'Contacto',
      investNow: 'Invertir Ahora',
      sustainability: 'Sostenibilidad'
    },
    home: {
      title: 'Modelos de IA Diseñados para tus Tareas Específicas',
      subtitle: 'Anachroni diseña y entrena modelos de IA personalizados optimizados para tus necesidades específicas. Usamos los mejores datasets curados y los modelos open-source más optimizados.',
      exploreModels: 'Explorar Modelos',
      getAccess: 'Obtener Acceso',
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
            title: 'Tecnología Probada',
            description: 'Construido sobre fundamentos open-source de vanguardia con optimizaciones propietarias',
            icon: '🚀'
          },
          {
            title: 'Eficiente y Sostenible',
            description: 'Hasta 80% de reducción en consumo de energía y costos operativos',
            icon: '🌱'
          }
        ]
      },
      ourModels: 'Nuestros Modelos',
      modelsPreview: 'Conoce la familia CapibaraGPT - modelos de IA eficientes diseñados para sistemas embebidos y dispositivos edge',
      viewAllModels: 'Ver Todos los Modelos'
    },
    models: {
      title: 'Modelos CapibaraGPT',
      subtitle: 'Nuestros modelos de IA embebida están diseñados para eficiencia y rendimiento, desde procesamiento de texto ligero hasta capacidades multimodales avanzadas.',
      exploreDetails: 'Ver detalles',
      model1B: {
        title: 'CapibaraGPT 1B',
        subtitle: 'Nuestro modelo ligero de solo texto optimizado para sistemas embebidos y dispositivos edge.',
        keyFeatures: 'Características Principales',
        useCases: 'Casos de Uso',
        features: [
          '1 billón de parámetros optimizados para eficiencia',
          'Perfecto para dispositivos móviles y embebidos',
          'Respuestas de ultra baja latencia',
          'Consumo mínimo de energía'
        ],
        cases: [
          'Aplicaciones móviles',
          'Dispositivos IoT',
          'Computación edge',
          'Procesamiento de texto en tiempo real'
        ],
        specs: {
          optimization: 'Optimización',
          optimizationDesc: 'Diseñado para dispositivos edge y hardware embebido',
          latency: 'Latencia',
          latencyDesc: 'Tiempos de respuesta ultrabajos',
          efficiency: 'Eficiencia',
          efficiencyDesc: 'Consumo mínimo de energía y memoria',
          useCasesLabel: 'Casos de uso',
          useCasesDesc: 'Apps móviles, IoT y procesamiento de texto en tiempo real'
        }
      },
      model3B: {
        title: 'CapibaraGPT 3B',
        subtitle: 'Nuestro modelo equilibrado que ofrece capacidades avanzadas de procesamiento de texto con uso eficiente de recursos.',
        keyFeatures: 'Características Principales',
        useCases: 'Casos de Uso',
        features: [
          '3 billones de parámetros para rendimiento mejorado',
          'Capacidades avanzadas de procesamiento de texto',
          'Mejor comprensión del contexto',
          'Uso eficiente de memoria'
        ],
        cases: [
          'Generación de contenido',
          'Análisis de texto',
          'Procesamiento de documentos',
          'Comprensión del lenguaje'
        ],
        specs: {
          balance: 'Equilibrio',
          balanceDesc: 'Gran rendimiento con uso eficiente de recursos',
          precision: 'Precisión',
          precisionDesc: 'Mejor comprensión del contexto',
          adaptability: 'Adaptabilidad',
          adaptabilityDesc: 'Fácil de ajustar para tareas específicas',
          useCasesLabel: 'Casos de uso',
          useCasesDesc: 'Generación de contenido, análisis de texto y procesamiento de documentos'
        }
      },
      model9B: {
        title: 'CapibaraGPT 9B',
        subtitle: 'Nuestro modelo más avanzado con capacidades multimodales completas y razonamiento mejorado.',
        keyFeatures: 'Características Principales',
        useCases: 'Casos de Uso',
        features: [
          '9 billones de parámetros para máximo rendimiento',
          'Capacidades multimodales completas',
          'Procesamiento avanzado de imagen y texto',
          'Capacidades de razonamiento mejoradas'
        ],
        cases: [
          'Asistentes de IA multimodal',
          'Comprensión de imágenes',
          'Tareas de razonamiento complejo',
          'Aplicaciones avanzadas de IA'
        ],
        specs: {
          power: 'Potencia',
          powerDesc: 'Nuestro modelo más grande para el máximo rendimiento',
          reasoning: 'Razonamiento',
          reasoningDesc: 'Razonamiento en varios pasos mejorado',
          creativity: 'Multimodalidad',
          creativityDesc: 'Comprensión conjunta de imagen y texto',
          useCasesLabel: 'Casos de uso',
          useCasesDesc: 'Asistentes multimodales y tareas de razonamiento complejo'
        }
      }
    },
    architecture: {
      title: 'Arquitectura Central: Visión Técnica',
      subtitle: 'En el corazón de CapibaraGPT se encuentra una arquitectura optimizada personalizada construida para entornos edge y cloud. El motor central está diseñado para equilibrar rendimiento, modularidad y escalabilidad con bajas demandas de memoria y computación.'
    },
    alignment: {
      title: 'Alineación Ética y Reducción de Sesgos',
      subtitle: 'CapibaraGPT está construido con un profundo compromiso con la IA centrada en el ser humano. Desde su fundación, el modelo integra salvaguardas arquitectónicas y protocolos de entrenamiento para garantizar un comportamiento ético, equidad y respeto por los valores humanos universales.',
      methods: [
        {
          title: 'Capa de Filtro Ético y de Sesgos',
          description: 'Una capa interna dedicada filtra tanto las entradas como las salidas utilizando un conjunto multilingüe de reglas éticas basadas en:',
          items: [
            'La Declaración Universal de los Derechos Humanos',
            'Directrices de la ONU sobre IA y Trabajo',
            'La Carta Humanística de IA'
          ]
        },
        {
          title: 'Compresión de Lenguaje Sintético',
          description: 'Al convertir las entradas en un formato simbólico estructurado, CapibaraGPT minimiza la ambigüedad lingüística basada en cultura, raza y género, reduciendo el sesgo a nivel representacional.'
        },
        {
          title: 'Validación de Fase Dual',
          description: 'Las entradas se verifican antes del procesamiento y las salidas se reevalúan después de la generación para asegurar que permanezcan dentro de límites éticos y no propaguen contenido dañino.'
        },
        {
          title: 'Detección de Entropía y Ambigüedad',
          description: 'Un módulo de entropía especializado detecta regiones de alta ambigüedad en las respuestas. En esos casos, el modelo cambia a un modo reflexivo o interrogativo en lugar de hacer suposiciones.'
        },
        {
          title: 'Diseño Ético Transparente',
          description: 'A diferencia de los sistemas de IA de caja negra, CapibaraGPT hace explícitos, modulares y auditables sus filtros éticos, permitiendo a usuarios e instituciones validar el comportamiento del modelo.'
        }
      ],
      values: [
        'No discriminatorio',
        'No manipulador',
        'Respetuoso con las diferencias culturales e individuales',
        'Apoyo al discurso democrático e inclusivo'
      ]
    },
    team: {
      title: 'Nuestro Equipo y Apoyos',
      subtitle: 'Somos una startup deep-tech española centrada en inteligencia artificial ética, eficiente y alineada con el ser humano. Nuestro equipo combina experiencia en aprendizaje automático, neurociencia, filosofía y sistemas embebidos para construir la infraestructura de IA de próxima generación para el mundo real.',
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
      subtitle: "Únete a nosotros en la construcción del futuro de la IA ética, eficiente y embebida.",
      investment: {
        title: "Oportunidades de Inversión",
        whyInvest: "¿Por qué invertir en Anachroni?",
        reasons: [
          "Parte del programa Google for Startups",
          "Apoyados por ENISA y el Gobierno Español",
          "Enfoque claro en IA embebida",
          "Tecnología probada con aplicaciones reales"
        ],
        getInTouch: "Contacta con Nosotros",
        contactText: "¿Interesado en invertir? Contáctanos para conocer más sobre nuestras oportunidades de inversión y cómo puedes ser parte de nuestro viaje.",
        taxBenefits: {
          title: "Beneficios Fiscales",
          description: "Los contribuyentes podrán deducirse el 50% de las cantidades satisfechas en el período por la suscripción de acciones o participaciones en empresas de nueva o reciente creación, pudiendo además de la aportación temporal al capital, aportar sus conocimientos empresariales o profesionales adecuados para el desarrollo de la entidad en la que invierten en los términos que establezca el acuerdo de inversión entre el contribuyente y la entidad.",
          maxDeduction: "La base máxima de deducción será de 100.000 euros anuales y estará formada por el valor de adquisición de las acciones o participaciones suscritas.",
          foreignInvestors: "Los inversores extranjeros pueden beneficiarse de la Ley de Startups, que ofrece beneficios fiscales especiales y procedimientos simplificados para la inversión internacional en startups españolas. Esto incluye un tipo impositivo reducido del 15% (frente al 25% estándar) y un programa especial de visados para inversores y emprendedores internacionales."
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
            description: "Arquitecturas neuronales avanzadas basadas en espacios de estados optimizadas para edge computing, robótica e interacción multimodal.",
            icon: "🔬"
          },
          {
            title: "Innovación",
            description: "Innovación continua en compresión, alineación, modelado de incertidumbre y razonamiento de contexto largo.",
            icon: "💡"
          }
        ]
      },
      businessModel: {
        title: "Modelo de Negocio",
        points: [
          {
            title: "Modelo de Licencias",
            description: "Desarrollamos la tecnología — nuestros socios la comercializan.",
            icon: "💼"
          },
          {
            title: "Niveles Flexibles",
            description: "Niveles de licencia flexibles para startups, empresas y despliegue OEM.",
            icon: "📊"
          }
        ]
      },
      industryAlliances: {
        title: "Alianzas Industriales",
        points: [
          {
            title: "Robótica",
            description: "Alianzas estratégicas con empresas de robótica, sistemas embebidos y electrónica de consumo.",
            icon: "🤖"
          },
          {
            title: "Integración",
            description: "Integración con robots humanoides, sistemas de automatización industrial inteligente y asistentes de IA personalizados.",
            icon: "🔄"
          }
        ]
      },
      mission: "Nuestra misión es clara: construir inteligencia ética, luego licenciarla a quienes construyen el futuro."
    },
    footer: {
      copyright: '© 2025 Anachroni',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad',
      investmentInfo: 'Información de Inversión'
    },
    experimentalLayers: {
      title: 'Capas Experimentales y Submodelos en CapibaraGPT',
      subtitle: 'CapibaraGPT integra un sistema modular de capas experimentales y submodelos diseñados para maximizar la inteligencia, coherencia y rendimiento incluso en dispositivos con recursos limitados.',
      layers: {
        title: '🧠 Capas Experimentales',
        items: [
          {
            name: 'Capa Platónica',
            description: 'Captura razonamiento abstracto y formas idealizadas para conceptualización de orden superior.'
          },
          {
            name: 'Capa de Ockham',
            description: 'Selecciona las hipótesis más simples y probables para reducir la carga cognitiva y mejorar la eficiencia.'
          },
          {
            name: 'Filtro Ético y de Sesgos',
            description: 'Filtra prompts y respuestas basándose en principios éticos universales y alineación humanista.'
          },
          {
            name: 'Capa de Conciencia Sintética',
            description: 'Añade percepción estructurada, introspección simulada y gestión de coherencia entre tareas.'
          },
          {
            name: 'Capa MoaI',
            description: 'Permite la integración profunda de entradas multimodales (texto, imagen, audio) usando matrices de interacción.'
          },
          {
            name: 'Capa PxByEmbed',
            description: 'Fusiona entradas a nivel de píxel y byte en embeddings unificados para razonamiento multimodal robusto.'
          },
          {
            name: 'Capa de Fusión Espacio-Estado',
            description: 'Aprovecha la dinámica espacio-estado (ej. Mamba) para procesamiento de contexto largo con baja memoria.'
          },
          {
            name: 'Capa de Incertidumbre',
            description: 'Estima la confianza usando Bayesian Dropout, inferencia Monte Carlo y técnicas de ensemble.'
          },
          {
            name: 'Descomponedor de Objetivos (PlaneadorTareas)',
            description: 'Traduce objetivos complejos en subobjetivos accionables, adaptándose dinámicamente al entorno.'
          },
          {
            name: 'Núcleo Selector RAG',
            description: 'Recupera información relevante sobre la marcha para mejorar el fundamento factual mediante memoria vectorial.'
          },
          {
            name: 'Capa OckhamEthicsSynth',
            description: 'Fusiona simplicidad, auto-verificaciones y filtros éticos en una capa de razonamiento unificada.'
          }
        ]
      },
      submodels: {
        title: '🧬 Submodelos Especializados',
        items: [
          {
            name: 'Submodelo AlephTILDE',
            description: 'Combina aprendizaje de reglas lógicas (Aleph) y árboles de decisión (TILDE) con selección basada en atención.'
          },
          {
            name: 'Submodelo DeepProbLog',
            description: 'Fusiona razonamiento neural y simbólico a través de programación lógica probabilística.'
          },
          {
            name: 'Dna_Capibara',
            description: 'Optimizado para genómica, integrando Filtros de Kalman, algoritmos EM y Bayes jerárquico.'
          },
          {
            name: 'CapibaraByte',
            description: 'Submodelo sin tokens que opera directamente en secuencias de bytes para compresión universal y velocidad.'
          },
          {
            name: 'CapibaraQuantum (Solo Entrenamiento)',
            description: 'Utiliza optimización cuántica pasiva para poda, dispersión y enrutamiento de expertos durante el entrenamiento.'
          },
          {
            name: 'Capa MetaBAMDP',
            description: 'Soporta toma de decisiones adaptativa bajo incertidumbre usando MDPs Bayesianos Adaptativos.'
          },
          {
            name: 'Mixture-of-Rookies',
            description: 'Un sistema ligero Mixture-of-Experts (MoE) optimizado para activación dispersa y cuantización.'
          }
        ]
      },
      footer: 'Todos los componentes son activados contextualmente por el Módulo de Activación Contextual de Puntuación, permitiendo la optimización en tiempo real del rendimiento de tareas y uso de recursos.'
    },
    sustainability: {
      title: 'Sostenibilidad y Eficiencia',
      subtitle: 'Comprometidos con la eficiencia energética y la sostenibilidad ambiental en el desarrollo de IA',
      metrics: {
        water: {
          title: 'Agua',
          standard: '~300 litros',
          optimized: '~50 litros',
          savings: '83% ↓',
          description: 'Por 1M inferencias (AWS GPU vs Axion + Google cooling)'
        },
        electricity: {
          title: 'Electricidad',
          standard: '~0.005 W/token',
          optimized: '~0.001 W/token',
          savings: '80% ↓',
          description: 'Consumo por token inferido (GPU vs Axion)'
        },
        inference: {
          title: 'Coste Inferencia',
          standard: '$0.10',
          optimized: '$0.03',
          savings: '70% ↓',
          description: 'Por 1M tokens (GPU A100 vs Axion + quantización 8-bit)'
        },
        training: {
          title: 'Coste Entrenamiento',
          standard: '$0.0025',
          optimized: '$0.0012',
          savings: '52% ↓',
          description: 'Por 1M parámetros (GPU A100 vs TPU v6)'
        }
      },
      optimizations: {
        training: {
          title: 'Entrenamiento en TPU v6',
          items: [
            'Rendimiento/Precio: 50% más eficiente que GPUs en transformers',
            'BF16/TF32 nativo: Reduce tiempo y energía de entrenamiento',
            'Ahorro demostrado: $2,500 vs $5,200 para 1B parámetros',
            'Energía 100% renovable en Google Cloud'
          ]
        },
        inference: {
          title: 'Inferencia en Axion',
          items: [
            '60% menos energía que x86 para inferencia',
            'Quantización 8-bit: Reduce coste computacional un 70%',
            'Mejor escalabilidad horizontal para inferencia masiva',
            'Ideal para APIs públicas y alto volumen'
          ]
        },
        impact: {
          title: 'Impacto Ambiental',
          items: [
            'CO₂: 12kg vs 45kg por 1M inferencias',
            'Agua: 5L vs 20L por hora de operación',
            'Enfriamiento eficiente en data centers',
            'Ubicación estratégica en regiones frías'
          ]
        }
      },
      scenarios: {
        ideal: {
          title: 'Casos Ideales',
          items: [
            'Modelos medianos (1B-50B parámetros)',
            'Inferencia de alto volumen/baja latencia',
            'APIs públicas con tráfico estable',
            'Empresas con compromiso ESG'
          ]
        },
        limitations: {
          title: 'Limitaciones',
          items: [
            'Inferencia en tiempo real para LLMs >200B',
            'Fine-tuning continuo intensivo',
            'Aplicaciones que requieren ultra baja latencia',
            'Modelos que necesitan actualización constante'
          ]
        },
        savings: {
          title: 'Ahorro Total',
          items: [
            'Entrenamiento: $42,000 vs $90,000 (modelo 50B)',
            'Inferencia: $300 vs $1,200 (1M req/mes)',
            'Total anual: ~$45,600 vs ~$104,400',
            'Ahorro total: 56% con TPU v6 + Axion'
          ]
        }
      }
    }
  }
}; 