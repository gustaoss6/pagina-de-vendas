import { useState, useEffect } from 'react';
import BuyModal from './components/BuyModal';
import { motion } from 'framer-motion';

const App = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      // Exibir o Sticky CTA quando passar de 80% da altura da tela (aproximadamente o Hero)
      if (currentScrollY > window.innerHeight * 0.8) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true, margin: "-100px" }
  };

  return (
    <div className="bg-background text-on-background font-body-lg min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
      
      {/* Top Navigation */}
      <nav className="hidden md:flex justify-between items-center px-gutter py-4 w-full max-w-container-max mx-auto bg-background/80 backdrop-blur-lg border-b border-outline-variant shadow-sm sticky top-0 z-50 transition-transform duration-300">
        <div className="font-display-lg-mobile text-xl font-bold tracking-tighter text-on-background">
          TECH-CHRONOS
        </div>
        <div className="flex items-center gap-8 font-label-caps text-label-caps">
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#performance">Performance</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#biometrics">Biometrics</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#specs">Specs</a>
          <a className="text-primary font-semibold hover:text-primary transition-colors duration-300 active:scale-95" href="#buy">BUY NOW</a>
        </div>
      </nav>

      {/* Sticky CTA (Appears on Scroll) */}
      <div 
        className={`fixed top-20 right-gutter z-40 transition-all duration-500 glass-panel rounded-full px-6 py-3 flex items-center gap-4 shadow-lg ${
          showStickyCTA ? 'translate-x-0 opacity-100' : 'translate-x-[150%] opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col">
          <span className="text-xs text-on-surface-variant line-through">R$ 289,00</span>
          <span className="font-stat-value text-stat-value text-primary">R$ 187,00</span>
        </div>
        <a 
          className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all" 
          href="#buy"
        >
          COMPRAR
        </a>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-section-gap-mobile md:pt-section-gap-desktop overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img 
              alt="Smartwatch Tech Chronos de Frente" 
              className="w-full h-full object-cover object-center" 
              src="/images/img1.png"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
          </div>
          
          <div className="relative z-10 w-full max-w-container-max mx-auto px-gutter text-center flex flex-col items-center gap-8">
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel font-label-caps text-label-caps text-primary tracking-widest uppercase"
            >
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              Exclusivo para homens, cheio de estilo
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background max-w-4xl text-gradient"
            >
              Conectividade Total, Saúde em Foco: O Smartwatch que Define seu Estilo de Vida.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl"
            >
              Performance de alta octanagem encontra artesanato de luxo. Projetado para quem exige o máximo da tecnologia e do design.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a 
                className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(173,198,255,0.3)] block text-center" 
                href="#buy"
              >
                COMPRE AGORA COM DESCONTO
              </a>
            </motion.div>
          </div>
        </section>

        {/* Conectividade Section */}
        <motion.section 
          {...fadeInUp}
          className="py-section-gap-mobile md:py-section-gap-desktop w-full max-w-container-max mx-auto px-gutter" 
          id="performance"
        >
          <div className="text-center mb-16">
            <h2 className="font-headline-md text-headline-md text-on-background mb-4">Sincronização Perfeita</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Nunca perca o ritmo. Notificações instantâneas e chamadas claras diretamente do seu pulso.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Card 1 */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-surface-container/50 to-surface-container-lowest/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="overflow-hidden rounded-xl h-[250px] sm:h-[350px] flex items-center justify-center bg-surface-container">
                <img 
                  alt="WhatsApp e notificações inteligentes na tela do relógio" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="/images/img2.png"
                />
              </div>
              <div className="relative z-10 mt-8">
                <h3 className="font-stat-value text-[20px] text-primary mb-2">Notificações Inteligentes</h3>
                <p className="text-on-surface-variant text-sm">WhatsApp, Instagram, E-mails. Tudo em um display nítido e responsivo.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-surface-container/50 to-surface-container-lowest/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="overflow-hidden rounded-xl h-[250px] sm:h-[350px] flex items-center justify-center bg-surface-container">
                <img 
                  alt="Chamadas Bluetooth no Smartwatch" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="/images/img5.jpg"
                />
              </div>
              <div className="relative z-10 mt-8">
                <h3 className="font-stat-value text-[20px] text-primary mb-2">Chamadas Bluetooth &amp; Voz AI</h3>
                <p className="text-on-surface-variant text-sm">Atenda e faça chamadas com áudio cristalino. Controle por voz integrado.</p>
              </div>
            </div>

          </div>
        </motion.section>

        {/* Saúde Section */}
        <section className="py-section-gap-mobile md:py-section-gap-desktop relative overflow-hidden bg-surface-container-low" id="biometrics">
          <div className="w-full max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              {...fadeInUp}
              className="order-2 md:order-1 flex flex-col gap-8"
            >
              <div>
                <h2 className="font-headline-md text-headline-md text-on-background mb-4 text-gradient">Seu Assistente de Bem-Estar 24/7</h2>
                <p className="text-on-surface-variant">Monitoramento contínuo para otimizar sua performance diária. Mais de 100 modos esportivos para registrar cada movimento.</p>
              </div>
              
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {/* Item 1 */}
                <motion.div variants={fadeInUp} className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-surface-variant">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center animate-pulse-vitality">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>monitor_heart</span>
                  </div>
                  <div>
                    <div className="font-stat-value text-lg">BPM Contínuo</div>
                    <div className="text-xs text-on-surface-variant">Monitoramento cardíaco</div>
                  </div>
                </motion.div>
                
                {/* Item 2 */}
                <motion.div variants={fadeInUp} className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-surface-variant">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
                  </div>
                  <div>
                    <div className="font-stat-value text-lg">Qualidade do Sono</div>
                    <div className="text-xs text-on-surface-variant">Análise profunda</div>
                  </div>
                </motion.div>
                
                {/* Item 3 */}
                <motion.div variants={fadeInUp} className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-surface-variant">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
                  </div>
                  <div>
                    <div className="font-stat-value text-lg">Hidratação</div>
                    <div className="text-xs text-on-surface-variant">Lembretes regulares</div>
                  </div>
                </motion.div>
                
                {/* Item 4 */}
                <motion.div variants={fadeInUp} className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-surface-variant">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>directions_run</span>
                  </div>
                  <div>
                    <div className="font-stat-value text-lg">100+ Modos</div>
                    <div className="text-xs text-on-surface-variant">Análise esportiva</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 md:order-2 relative"
            >
              <img 
                alt="Smartwatch monitorando biometria e exercícios" 
                className="w-full h-auto relative z-10 object-contain drop-shadow-2xl max-h-[500px] mx-auto" 
                src="/images/img3.jpg"
              />
              <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full z-0"></div>
            </motion.div>
            
          </div>
        </section>

        {/* Especificações & Faces */}
        <section className="py-section-gap-mobile md:py-section-gap-desktop w-full max-w-container-max mx-auto px-gutter" id="specs">
          <div className="text-center mb-16">
            <h2 className="font-headline-md text-headline-md text-on-background mb-4">Engenharia de Precisão</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Várias opções de mostrador para combinar com qualquer ocasião. Construção em aço inoxidável e vidro temperado.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden glass-panel group flex items-center justify-center p-8 bg-surface-container/30"
            >
              <img 
                alt="Mostradores personalizáveis e design do relógio" 
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105 max-h-[450px]" 
                src="/images/img4.jpg"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center gap-6"
            >
              <h3 className="font-stat-value text-2xl text-primary">Personalização Infinita</h3>
              <p className="text-on-surface-variant">Escolha entre dezenas de mostradores pré-instalados ou crie o seu próprio usando fotos da galeria. Interface totalmente em Português.</p>
              
              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-4 pb-4 border-b border-surface-variant">
                  <span className="material-symbols-outlined text-secondary">language</span>
                  <span className="flex-grow">Idiomas Suportados</span>
                  <span className="font-bold text-on-surface">Português, Inglês, Espanhol</span>
                </div>
                <div className="flex items-center gap-4 pb-4 border-b border-surface-variant">
                  <span className="material-symbols-outlined text-secondary">battery_charging_full</span>
                  <span className="flex-grow">Duração da Bateria</span>
                  <span className="font-bold text-on-surface">Até 7 dias</span>
                </div>
                <div className="flex items-center gap-4 pb-4 border-b border-surface-variant">
                  <span className="material-symbols-outlined text-secondary">water</span>
                  <span className="flex-grow">Resistência à Água</span>
                  <span className="font-bold text-on-surface">IP68 (Respingos e Suor)</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Parallax Banner */}
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden glass-panel flex items-center justify-center mt-12 bg-surface-container-highest">
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img 
                alt="Smartwatch premium no pulso com acabamento luxuoso" 
                className="absolute inset-0 w-full h-[150%] object-cover opacity-60 mix-blend-luminosity" 
                style={{ 
                  transform: `translateY(${(scrollY - 2000) * 0.08}px)`,
                  top: '-25%'
                }}
                src="/images/img6.jpg"
              />
            </div>
            <div className="relative z-10 text-center px-4">
              <h3 className="font-display-lg-mobile text-3xl md:text-5xl font-bold text-white mb-2 shadow-black drop-shadow-md">Design Premium.</h3>
              <h3 className="font-display-lg-mobile text-3xl md:text-5xl font-bold text-primary shadow-black drop-shadow-md">Desempenho Impecável.</h3>
            </div>
          </div>
        </section>

        {/* Final CTA & Guarantee */}
        <motion.section 
          {...fadeInUp}
          className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-lowest border-t border-outline-variant/30" 
          id="buy"
        >
          <div className="w-full max-w-container-max mx-auto px-gutter text-center flex flex-col items-center gap-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
            
            <h2 className="font-headline-md text-headline-md text-on-background">100% Original e Autêntico</h2>
            <p className="text-on-surface-variant max-w-lg">Adquira agora com garantia de qualidade. Oferta por tempo limitado.</p>
            
            <div className="glass-panel p-8 rounded-3xl mt-8 max-w-md w-full border border-primary/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-on-surface-variant line-through mb-2">De: R$ 289,00</span>
                <div className="flex items-start justify-center gap-1 mb-8">
                  <span className="text-2xl mt-2 font-stat-value text-primary">R$</span>
                  <span className="font-display-lg text-6xl text-primary tracking-tighter">187<span className="text-3xl">,00</span></span>
                </div>
                
                {/* Abre o modal de captura de lead antes de ir para o Mercado Livre */}
                <button
                  onClick={() => setIsBuyModalOpen(true)}
                  className="w-full bg-primary text-on-primary py-4 rounded-xl font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(173,198,255,0.4)]"
                >
                  COMPRE AGORA COM DESCONTO
                </button>
                
                <p className="text-xs text-on-surface-variant mt-4 flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">lock</span> Pagamento 100% Seguro
                </p>
              </div>
            </div>
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="w-full py-section-gap-mobile px-gutter flex flex-col items-center gap-base text-center bg-surface-container-lowest border-t border-surface-container-low">
        <div className="font-display-lg-mobile text-lg text-primary mb-4">TECH-CHRONOS</div>
        <div className="flex flex-wrap justify-center gap-6 font-body-sm text-body-sm mb-8">
          <a className="text-on-surface-variant hover:underline" href="#">Privacy Policy</a>
          <a className="text-on-surface-variant hover:underline" href="#">Terms of Service</a>
          <a className="text-on-surface-variant hover:underline" href="#">Authenticity Guarantee</a>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant opacity-60">© 2024 TECH-CHRONOS. High-Performance Biometrics.</p>
      </footer>

      {/* Bottom Navigation (Mobile Only) */}
      <nav className="flex md:hidden justify-around items-center w-full py-3 px-6 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] docked full-width bottom-0 fixed z-50 rounded-t-xl">
        <a className="text-on-surface-variant flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity active:scale-90 duration-150 gap-1" href="#specs">
          <span className="material-symbols-outlined">settings_input_component</span>
          <span className="font-label-caps text-[10px]">Specs</span>
        </a>
        <a className="text-on-surface-variant flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity active:scale-90 duration-150 gap-1" href="#biometrics">
          <span className="material-symbols-outlined">monitor_heart</span>
          <span className="font-label-caps text-[10px]">Health</span>
        </a>
        <a className="text-on-surface-variant flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity active:scale-90 duration-150 gap-1" href="#buy">
          <span className="material-symbols-outlined">verified_user</span>
          <span className="font-label-caps text-[10px]">Warranty</span>
        </a>
        <a className="text-primary flex flex-col items-center justify-center hover:opacity-100 transition-opacity active:scale-90 duration-150 gap-1" href="#buy">
          <span className="material-symbols-outlined">shopping_cart</span>
          <span className="font-label-caps text-[10px]">Order</span>
        </a>
      </nav>

      {/* Modal de Compra com captura de lead */}
      <BuyModal isOpen={isBuyModalOpen} onClose={() => setIsBuyModalOpen(false)} />

    </div>
  );
};

export default App;
