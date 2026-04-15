import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const buyers = [
  "Maria S., São Paulo", "Ana C., Rio de Janeiro", "Juliana M., Minas Gerais",
  "Fernanda T., Paraná", "Beatriz L., Bahia", "Camila R., Santa Catarina",
  "Amanda B., Goiás", "Letícia V., Pernambuco", "Patrícia D., Ceará",
  "Vanessa K., Rio Grande do Sul", "Tatiana F., Espírito Santo", "Roberta N., Distrito Federal"
];

export function PurchasePopup() {
  const [currentBuyer, setCurrentBuyer] = useState<string | null>(null);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let hideTimeoutId: NodeJS.Timeout;

    const scheduleNextPopup = () => {
      // Random interval between 4 to 6 seconds (4000ms to 6000ms)
      const nextDelay = Math.floor(Math.random() * 2000) + 4000;
      
      timeoutId = setTimeout(() => {
        const randomBuyer = buyers[Math.floor(Math.random() * buyers.length)];
        setCurrentBuyer(randomBuyer);
        
        hideTimeoutId = setTimeout(() => {
          setCurrentBuyer(null);
          scheduleNextPopup(); // Schedule next one after hiding
        }, 3500); // Show for 3.5 seconds
      }, nextDelay);
    };

    scheduleNextPopup(); // Start the cycle

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(hideTimeoutId);
    };
  }, []);

  return (
    <AnimatePresence>
      {currentBuyer && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 left-4 md:bottom-8 md:left-8 z-50 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-brand-100 p-4 flex items-center gap-4 max-w-[280px] sm:max-w-xs"
        >
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle2 className="text-green-600" size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">{currentBuyer}</p>
            <p className="text-xs text-slate-500">Acabou de comprar o curso</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
