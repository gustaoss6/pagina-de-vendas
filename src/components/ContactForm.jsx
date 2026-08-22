import { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.target);
    
    // Convert to JSON
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStatus('success');
        e.target.reset(); // Limpa o formulário após o sucesso
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-section-gap-mobile md:py-section-gap-desktop w-full max-w-container-max mx-auto px-gutter">
      <div className="max-w-2xl mx-auto glass-panel p-8 md:p-12 rounded-3xl border border-surface-variant relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent z-0"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-8">
            <h2 className="font-headline-md text-headline-md text-on-background mb-4">Entre em Contato</h2>
            <p className="text-on-surface-variant">
              Ficou com alguma dúvida ou quer saber mais sobre o smartwatch? Preencha o formulário abaixo.
            </p>
          </div>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/20 border border-primary/40 text-primary p-6 rounded-2xl text-center"
            >
              <span className="material-symbols-outlined text-4xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <h3 className="font-stat-value text-xl mb-1">Mensagem enviada com sucesso!</h3>
              <p className="text-on-surface-variant text-sm">Nossa equipe retornará o contato em breve.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Access Key Required for Web3Forms */}
              <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY} />
              
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-sm font-label-caps text-on-surface-variant ml-1">Nome Completo</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  required 
                  className="bg-surface-container-highest border border-outline-variant rounded-xl px-4 py-3 text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-label-caps text-on-surface-variant ml-1">E-mail</label>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  required 
                  className="bg-surface-container-highest border border-outline-variant rounded-xl px-4 py-3 text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-sm font-label-caps text-on-surface-variant ml-1">Mensagem</label>
                <textarea 
                  name="message" 
                  id="message" 
                  required 
                  rows="4"
                  className="bg-surface-container-highest border border-outline-variant rounded-xl px-4 py-3 text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Como podemos te ajudar?"
                ></textarea>
              </div>

              {status === 'error' && (
                <p className="text-error text-sm text-center">
                  Ocorreu um erro ao enviar sua mensagem. Tente novamente.
                </p>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="mt-2 bg-primary text-on-primary py-4 rounded-xl font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(173,198,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>Enviando...</>
                ) : (
                  <>
                    <span>ENVIAR MENSAGEM</span>
                    <span className="material-symbols-outlined text-[16px]">send</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
