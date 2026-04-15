import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { motion, AnimatePresence } from 'motion/react';

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-brand-100 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-50 md:hidden flex justify-center"
        >
          <Button href="#oferta" fullWidth className="py-3 text-base">
            QUERO COMEÇAR AGORA
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
