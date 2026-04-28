import { useState, useEffect } from 'react';

// Shared state for all hook instances
let globalIsDarkMode = typeof window !== 'undefined' ? (
  localStorage.getItem('theme') === 'dark' || 
  (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
) : false;

const THEME_CHANGE_EVENT = 'app-theme-change';

export function useThemeViewModel() {
  const [isDarkMode, setIsDarkMode] = useState(globalIsDarkMode);

  useEffect(() => {
    const handleThemeChange = () => {
      setIsDarkMode(globalIsDarkMode);
    };

    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    
    // Initial sync
    const root = window.document.documentElement;
    if (globalIsDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    };
  }, []);

  const toggleTheme = () => {
    globalIsDarkMode = !globalIsDarkMode;
    const root = window.document.documentElement;
    if (globalIsDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT));
  };

  return {
    isDarkMode,
    toggleTheme
  };
}
