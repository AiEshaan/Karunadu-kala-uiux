import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ExploreScreen } from './ui/screens/ExploreScreen';
import { MapScreen } from './ui/screens/MapScreen';
import { EventsScreen } from './ui/screens/EventsScreen';
import { WorkshopsScreen } from './ui/screens/WorkshopsScreen';
import { ArtDetailScreen } from './ui/screens/ArtDetailScreen';
import { ProfileScreen } from './ui/screens/ProfileScreen';
import { CommunityScreen } from './ui/screens/CommunityScreen';
import { NavigationRail } from './ui/navigation/NavigationRail';
import { CultureChat } from './ui/components/CultureChat';
import { MotionBackground } from './ui/components/MotionBackground';
import { ThemeToggle } from './ui/components/ThemeToggle';
import { AnimatedPage } from './ui/components/AnimatedPage';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { isDatabaseEmpty, seedDatabase } from './data/seed';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { LanguageToggle } from './ui/components/LanguageToggle';

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="h-full w-full">
        <Routes location={location}>
          <Route path="/" element={<AnimatedPage><ExploreScreen /></AnimatedPage>} />
          <Route path="/art/:id" element={<AnimatedPage><ArtDetailScreen /></AnimatedPage>} />
          <Route path="/map" element={<AnimatedPage><MapScreen /></AnimatedPage>} />
          <Route path="/events" element={<AnimatedPage><EventsScreen /></AnimatedPage>} />
          <Route path="/workshops" element={<AnimatedPage><WorkshopsScreen /></AnimatedPage>} />
          <Route path="/community" element={<AnimatedPage><CommunityScreen /></AnimatedPage>} />
          <Route path="/profile" element={<AnimatedPage><ProfileScreen /></AnimatedPage>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    const initDb = async () => {
      try {
        const empty = await isDatabaseEmpty();
        if (empty) {
          console.log('Database empty, seeding initial data...');
          await seedDatabase();
        }
      } catch (err) {
        console.warn('Database initialization skipped or failed:', err);
      }
    };
    initDb();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <div 
            className="flex h-full w-full bg-art-bg text-art-ink overflow-hidden selection:bg-art-brand/10 relative"
            role="application"
            aria-label="Karnataka Heritage Guild"
          >
            <MotionBackground />
            <NavigationRail />
            <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            
            <main 
              id="main-content"
            className="flex-1 lg:ml-24 pb-20 lg:pb-0 overflow-hidden relative min-h-0 bg-art-bg focus:outline-none"
            tabIndex={-1}
          >
            <AppRoutes />
            <CultureChat />
          </main>
        </div>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}
