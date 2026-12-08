import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import emailjs from '@emailjs/browser';
import Models from './pages/Models';
import Capibara6 from './pages/Capibara6';
import ExperimentalLayers from './pages/ExperimentalLayers';
import Architecture from './pages/Architecture';
import Alignment from './pages/Alignment';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import Sustainability from './pages/Sustainability';
import SEO from './components/SEO';
import SchemaMarkup from './components/SchemaMarkup';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';
import NotFound from './pages/NotFound';

// Inicializar EmailJS con la Public Key
emailjs.init('zJ7nDvt98s4zz0HYu');

const organizationSchema = {
  name: "Anachroni",
  url: "https://anachroni.co",
  logo: "https://anachroni.co/LogoGuayT.png",
  sameAs: [
    "https://linkedin.com/company/anachroni",
    "https://github.com/anachroni-co"
  ],
  founder: [
    { "@type": "Person", name: "Marco Durán Cabobianco", sameAs: "https://www.linkedin.com/in/marco-duran-ai/" },
    { "@type": "Person", name: "Alexia Ruíz Aleman", sameAs: "https://www.linkedin.com/in/ruiz-aleman/" }
  ]
};


const AppContent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];
  const navLinks: [string, string][] = [
    ['/capibara6', 'Capibara6'],
    ['/models', t.navigation.models],
    ['/architecture', t.navigation.architecture],
    ['/alignment', t.navigation.alignment],
    ['/sustainability', t.navigation.sustainability],
    ['/team', t.navigation.team],
    ['/contact', t.navigation.contact]
  ];

  return (
    <div className="min-h-screen overflow-hidden text-white bg-gradient-to-br from-purple-900 via-black to-black">
      {/* Imagen de fondo solo en desktop/tablet */}
      <div 
        className="fixed right-0 z-0 hidden w-1/4 pointer-events-none opacity-10 h-1/2 sm:block"
        style={{
          backgroundImage: 'url(/CapibaraGPT.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'top right',
          backgroundRepeat: 'no-repeat',
          filter: 'blur(1px)',
          top: '140px'
        }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b bg-black/50 backdrop-blur-sm border-purple-500/20">
        <div className="flex items-center justify-between w-full pl-0 pr-4 mx-auto max-w-7xl sm:pr-8 md:pr-12">
          <Link to="/" className="flex items-center justify-start h-10 sm:h-12 pl-0 pr-8 sm:pr-20 pt-2 sm:pt-6 relative z-[60]">
            <img 
              src="/logoAnachroni.png" 
              alt="Anachroni" 
              className="max-w-[480px] h-40 sm:max-w-[960px] sm:h-80"
              loading="eager"
            />
          </Link>
          
          {/* Desktop Menu */}
          <div className="items-center justify-end flex-1 hidden py-3 space-x-4 text-sm font-light sm:space-x-6 sm:text-base md:flex sm:py-4">
            {navLinks.map(([to, label]) => (
              <Link key={to} to={to} className="transition-opacity hover:opacity-70">{label}</Link>
            ))}
            <Link 
              to="/contact" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 ml-2 sm:ml-4 transition-all rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:scale-105 shadow-lg shadow-purple-500/20"
            >
              <span className="font-medium whitespace-nowrap">{t.navigation.requestDemo}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="ml-auto mr-2 text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Mobile Menu */}
          <motion.div 
            className={`fixed inset-0 w-full h-screen min-h-screen z-40 md:hidden ${isMenuOpen ? 'flex' : 'hidden'} bg-white text-gray-900 flex items-center justify-center`}
            style={{ backgroundColor: '#fff' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isMenuOpen ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col items-center justify-center w-full h-screen min-h-screen space-y-10 text-2xl font-semibold">
              {navLinks.map(([to, label]) => (
                <Link key={to} to={to} onClick={() => setIsMenuOpen(false)} className="transition-colors hover:text-purple-600">{label}</Link>
              ))}
              <Link 
                to="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 px-8 py-3 text-white transition-all rounded-lg shadow-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:scale-105 shadow-purple-500/20"
              >
                <span className="font-medium whitespace-nowrap">{t.navigation.requestDemo}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </nav>

      <div className="pt-32">
        <Routes>
          <Route path="/capibara6" element={<Capibara6 />} />
          <Route path="/models" element={<Models />} />
          <Route path="/models/*" element={<Navigate to="/models" replace />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/experimental-layers" element={<ExperimentalLayers />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/alignment" element={<Alignment />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:section" element={<Legal />} />
          <Route path="/" element={
            <main className="relative min-h-screen">
              {/* Purple Particle Background */}
              <div className="absolute inset-0 bg-[url('/particles-bg.jpg')] bg-cover bg-center opacity-50" />

              {/* Hero Section */}
              <div className="relative z-10 px-6 pt-24 pb-32">
                <div className="w-full max-w-6xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                  >
                    <h1 className="mb-8 text-4xl font-light leading-tight md:text-6xl">
                      {t.home.title}
                    </h1>
                    <p className="max-w-3xl mx-auto mb-12 text-lg font-light text-gray-300 md:text-xl">
                      {t.home.subtitle}
                    </p>

                    <motion.div
                      className="flex flex-col gap-4 justify-center sm:flex-row"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Link
                        to="/capibara6"
                        className="px-8 py-4 text-center text-lg transition-all rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:scale-105 shadow-lg shadow-purple-500/20"
                      >
                        {t.home.exploreModels}
                      </Link>
                      <Link
                        to="/contact"
                        className="px-8 py-4 text-center text-lg transition-all border-2 border-purple-600 rounded-lg hover:bg-purple-900/30 hover:scale-105"
                      >
                        {t.home.getAccess}
                      </Link>
                    </motion.div>
                  </motion.div>

                  {/* Services Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-32"
                  >
                    <h2 className="mb-16 text-3xl font-light text-center md:text-5xl">
                      {t.home.services.title}
                    </h2>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                      {t.home.services.items.map((service: any, index: number) => (
                        <motion.div
                          key={service.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                          className="p-8 transition-all border rounded-2xl bg-gradient-to-br from-purple-900/30 to-purple-800/10 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40 hover:scale-105"
                        >
                          <div className="mb-4 text-4xl">{service.icon}</div>
                          <h3 className="mb-4 text-xl font-light">{service.title}</h3>
                          <p className="text-gray-300">{service.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Why Anachroni Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-32"
                  >
                    <h2 className="mb-16 text-3xl font-light text-center md:text-5xl">
                      {t.home.whyAnachroni.title}
                    </h2>
                    <div className="grid gap-8 md:grid-cols-2">
                      {t.home.whyAnachroni.items.map((item: any, index: number) => (
                        <motion.div
                          key={item.title}
                          initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                          className="flex gap-6 p-8 transition-all border rounded-2xl bg-gradient-to-br from-purple-900/20 to-purple-800/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40"
                        >
                          <div className="text-5xl flex-shrink-0">{item.icon}</div>
                          <div>
                            <h3 className="mb-3 text-2xl font-light">{item.title}</h3>
                            <p className="text-lg text-gray-300">{item.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Products */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="mt-32"
                  >
                    <h2 className="mb-8 text-3xl font-light text-center md:text-5xl">
                      {t.home.products.title}
                    </h2>
                    <p className="max-w-3xl mx-auto mb-16 text-lg text-center text-gray-300">
                      {t.home.products.subtitle}
                    </p>
                    <div className="grid gap-8 md:grid-cols-2">
                      {t.home.products.items.map((product: any) => {
                        const productClass = "flex flex-col p-8 transition-all border rounded-2xl bg-gradient-to-br from-purple-900/30 to-purple-800/10 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/50 hover:scale-[1.02]";
                        const productContent = (
                          <>
                            <span className="self-start mb-4 px-3 py-1 text-xs rounded-full border border-purple-400/40 bg-purple-900/40 text-purple-200">{product.badge}</span>
                            <h3 className="mb-2 text-3xl font-light">{product.name}</h3>
                            <p className="mb-4 text-lg text-purple-200">{product.tagline}</p>
                            <p className="mb-6 text-gray-300">{product.description}</p>
                            <span className="mt-auto text-sm font-medium text-purple-300">→ {product.cta}</span>
                          </>
                        );
                        return /^https?:\/\//.test(product.link) ? (
                          <a
                            key={product.name}
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={productClass}
                          >
                            {productContent}
                          </a>
                        ) : (
                          <Link key={product.name} to={product.link} className={productClass}>
                            {productContent}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Portfolio: projects in development */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                    className="mt-32"
                  >
                    <h2 className="mb-8 text-3xl font-light text-center md:text-5xl">
                      {t.home.portfolio.title}
                    </h2>
                    <p className="max-w-3xl mx-auto mb-16 text-lg text-center text-gray-300">
                      {t.home.portfolio.subtitle}
                    </p>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                      {t.home.portfolio.items.map((project: any) => {
                        const cardClass = "flex flex-col p-8 transition-all border rounded-2xl bg-gradient-to-br from-purple-900/20 to-purple-800/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40";
                        const content = (
                          <>
                            <div className="flex flex-wrap gap-2 mb-4">
                              <span className="px-3 py-1 text-xs rounded-full border border-purple-400/40 bg-purple-900/40 text-purple-200">{project.area}</span>
                              <span className="px-3 py-1 text-xs rounded-full border border-gray-500/40 text-gray-300">{project.status}</span>
                            </div>
                            <h3 className="mb-3 text-2xl font-light">{project.name}</h3>
                            <p className="mb-6 text-gray-300">{project.description}</p>
                            {project.link && (
                              <span className="mt-auto text-sm font-medium text-purple-300">→ {project.cta}</span>
                            )}
                          </>
                        );
                        return project.link ? (
                          <a
                            key={project.name}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${cardClass} hover:scale-[1.02]`}
                          >
                            {content}
                          </a>
                        ) : (
                          <div key={project.name} className={cardClass}>
                            {content}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              </div>
            </main>
          } />
        </Routes>
      </div>

      {/* Footer */}
      <footer className="py-4 mt-auto text-xs text-gray-400 border-t border-purple-500/20">
        <div className="flex flex-col items-center justify-between max-w-6xl gap-4 px-6 mx-auto md:flex-row">
          <div className="flex flex-col items-center gap-3 md:flex-row">
            <span>{t.footer.copyright}</span>
            <div className="flex items-center gap-3">
              <a 
                href="https://creativecommons.org/licenses/by-sa/4.0/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>CC BY-SA 4.0</span>
              </a>
              <Link to="/legal/notice" className="transition-colors hover:text-white">{t.footer.legalNotice}</Link>
              <Link to="/legal/privacy" className="transition-colors hover:text-white">{t.footer.privacyPolicy}</Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:info@anachroni.co" className="transition-colors hover:text-white">
              info@anachroni.co
            </a>
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com/anachroni-co/capibaraGPT_v3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                <img 
                  src="https://img.shields.io/github/stars/anachroni-co/capibaraGPT_v3?style=social" 
                  alt="CapibaraGPT on GitHub"
                  className="h-5"
                />
              </a>
              <a 
                href="https://pypi.org/project/capibara/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                <img 
                  src="https://badge.fury.io/py/capibara.svg" 
                  alt="PyPI version"
                  className="h-5"
                />
              </a>
              <a 
                href="https://capibara.readthedocs.io/en/latest/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                <img 
                  src="https://readthedocs.org/projects/capibara/badge/?version=latest" 
                  alt="Documentation Status"
                  className="h-5"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// SEO de la portada: solo en "/". Antes se pintaba en todas las rutas después
// del <SEO> de cada página y lo sobrescribía (todas se titulaban "Home").
const HomeSEO = () => {
  const { pathname } = useLocation();
  if (pathname !== '/') return null;
  return (
    <SEO
      title="Anachroni: custom AI models and AI agents for business"
      description="Anachroni designs and trains custom AI models optimized for specific tasks. We use the best curated datasets and the most optimized open-source models for maximum efficiency."
      keywords={[
        "AI", "Artificial Intelligence", "Custom AI Models", "LLM", "Large Language Model",
        "AI Training", "Curated Datasets", "Open Source AI", "Model Optimization",
        "Task-Specific AI", "Embedded AI", "Edge Computing", "Machine Learning", "Deep Learning",
        "CapibaraGPT", "SSM", "State Space Model", "Mamba", "Sustainable AI"
      ]}
    />
  );
};

const App = () => {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <AppContent />
          <SchemaMarkup type="Organization" data={organizationSchema} />
          <HomeSEO />
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
};

export default App;