import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BuyModal = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.target);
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
        // Usar setTimeout para garantir que o React renderize o estado "Redirecionando..."
        setTimeout(() => {
          window.location.assign("https://www.mercadolivre.com.br/");
        }, 800);
      } else {
        console.error("Web3Forms error:", result);
        setStatus('error');
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-surface-container-high border border-outline-variant rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="text-center mb-6 mt-2">
              <h3 className="font-headline-md text-2xl text-on-background mb-2">Finalizar Compra</h3>
              <p className="text-on-surface-variant text-sm">
                Preencha seus dados rápidos para garantir o desconto antes de ir para o Mercado Livre.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY} />
              <input type="hidden" name="subject" value="Novo Lead (Intenção de Compra)" />
              
              <div className="flex flex-col gap-1">
                <label htmlFor="modal-name" className="text-sm font-label-caps text-on-surface-variant ml-1">Nome Completo</label>
                <input 
                  type="text" 
                  name="name" 
                  id="modal-name" 
                  required 
                  className="bg-surface-container-highest border border-outline-variant rounded-xl px-4 py-3 text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="modal-email" className="text-sm font-label-caps text-on-surface-variant ml-1">E-mail</label>
                <input 
                  type="email" 
                  name="email" 
                  id="modal-email" 
                  required 
                  className="bg-surface-container-highest border border-outline-variant rounded-xl px-4 py-3 text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              {status === 'error' && (
                <p className="text-error text-sm text-center">
                  Ocorreu um erro. Tente novamente.
                </p>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading' || status === 'success'}
                className="mt-4 w-full bg-primary text-on-primary py-4 rounded-xl font-label-caps text-label-caps hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(173,198,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>Processando...</>
                ) : status === 'success' ? (
                  <>Redirecionando...</>
                ) : (
                  <>
                    <span>CONTINUAR PARA PAGAMENTO</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BuyModal;
