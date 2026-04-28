import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Languages } from 'lucide-react';
import { Magnetic } from './Magnetic';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <Magnetic>
      <button
        onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
        className="w-12 h-12 bg-white dark:bg-zinc-800 border border-art-border/30 dark:border-zinc-700 shadow-sm rounded-2xl flex items-center justify-center text-art-brand transition-all hover:scale-105 active:scale-95 group overflow-hidden relative"
        aria-label="Toggle language"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={language}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="flex flex-col items-center"
          >
             <span className="text-[10px] font-black">{language === 'en' ? 'ಅ' : 'A'}</span>
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-art-brand/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>
    </Magnetic>
  );
}
