import { motion } from 'framer-motion';

const Hero = ({ onBuyClick }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-section-gap-mobile md:pt-section-gap-desktop overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          alt="Smartwatch Tech Chronos"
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
          <button
            onClick={onBuyClick}
            className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(173,198,255,0.3)]"
          >
            COMPRE AGORA COM DESCONTO
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
