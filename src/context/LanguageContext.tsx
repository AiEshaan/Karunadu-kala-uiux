import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'kn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    'nav.explore': 'Explore',
    'nav.map': 'Map',
    'nav.events': 'Events',
    'nav.workshops': 'Workshops',
    'nav.community': 'Community',
    'nav.profile': 'Profile',
    'explore.title': 'The Golden Heritage',
    'explore.subtitle': 'Discover the pulse of Karnataka’s timeless traditions and master artisans.',
    'explore.search': 'Search traditions...',
    'btn.book': 'Book Now',
    'btn.booked': 'Booked',
    'btn.join': 'Join Session',
    'common.history': 'History',
    'common.region': 'Region',
    'common.language': 'English / ಕನ್ನಡ',
  },
  kn: {
    'nav.explore': 'ಅನ್ವೇಷಿಸಿ',
    'nav.map': 'ನಕ್ಷೆ',
    'nav.events': 'ಕಾರ್ಯಕ್ರಮಗಳು',
    'nav.workshops': 'ಕಾರ್ಯಾಗಾರಗಳು',
    'nav.community': 'ಸಮುದಾಯ',
    'nav.profile': 'ಪ್ರೊಫೈಲ್',
    'explore.title': 'ಸುವರ್ಣ ಪರಂಪರೆ',
    'explore.subtitle': 'ಕರ್ನಾಟಕದ ಕಾಲಾತೀತ ಸಂಪ್ರದಾಯಗಳು ಮತ್ತು ಶ್ರೇಷ್ಠ ಕಲಾವಿದರ ಸ್ಪಂದನವನ್ನು ಅನ್ವೇಷಿಸಿ.',
    'explore.search': 'ಸಂಪ್ರದಾಯಗಳನ್ನು ಹುಡುಕಿ...',
    'btn.book': 'ಈಗಲೇ ಕಾಯ್ದಿರಿಸಿ',
    'btn.booked': 'ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ',
    'btn.join': 'ಸೇರಿಕೊಳ್ಳಿ',
    'common.history': 'ಇತಿಹಾಸ',
    'common.region': 'ಪ್ರದೇಶ',
    'common.language': 'ಕನ್ನಡ / English',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
