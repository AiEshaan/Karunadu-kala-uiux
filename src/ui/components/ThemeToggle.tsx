import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useThemeViewModel } from '../../viewmodels/useThemeViewModel';

export function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useThemeViewModel();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="fixed top-6 right-6 lg:top-10 lg:right-10 z-[60] w-12 h-12 rounded-full bg-art-rail border border-art-border flex items-center justify-center shadow-lg cursor-pointer transition-colors duration-300"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDarkMode ? 'dark' : 'light'}
          initial={{ y: 20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.3, ease: 'backOut' }}
          className="text-art-brand dark:text-art-ink"
        >
          {isDarkMode ? <Moon size={20} fill="currentColor" /> : <Sun size={20} />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}
