import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, Calendar, BookOpen, User, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Magnetic } from '../components/Magnetic';
import { useLanguage } from '../../context/LanguageContext';

export function NavigationRail() {
  const { t } = useLanguage();
  const location = useLocation();

  const links = [
    { to: '/', icon: <Home size={22} />, label: t('nav.explore') },
    { to: '/map', icon: <MapIcon size={22} />, label: t('nav.map') },
    { to: '/community', icon: <Users size={22} />, label: t('nav.community') },
    { to: '/events', icon: <Calendar size={22} />, label: t('nav.events') },
    { to: '/workshops', icon: <BookOpen size={22} />, label: t('nav.workshops') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full h-20 bg-art-bg/80 dark:bg-art-bg/80 backdrop-blur-xl border-t border-art-border/20 flex flex-row justify-around items-center px-4 z-50 lg:left-0 lg:top-0 lg:h-full lg:w-24 lg:flex-col lg:py-12 lg:border-r lg:border-t-0 lg:px-0 lg:justify-start lg:bg-art-bg transition-all duration-500">
      <div className="hidden lg:flex w-14 h-14 rounded-2xl overflow-hidden bg-art-brand items-center justify-center mb-12 shadow-[0_20px_40px_-10px_rgba(26,60,52,0.3)]">
        <img 
          src="/logo.webp" 
          alt="KK Logo" 
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1582555172866-f73bb126c739?w=100';
          }}
        />
      </div>
      
      <div className="flex flex-row flex-1 justify-around w-full lg:flex-col lg:justify-start lg:gap-10 lg:w-auto">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Magnetic key={link.to}>
              <NavLink
                to={link.to}
                aria-label={link.label}
                className="group relative flex flex-col items-center gap-1.5 transition-all text-art-clay/40 hover:text-art-brand"
              >
                <div className={`p-3.5 rounded-[1.25rem] transition-all duration-500 ${
                  isActive 
                    ? 'bg-art-brand text-white shadow-lg shadow-art-brand/20' 
                    : 'bg-transparent group-hover:bg-art-rail group-hover:text-art-brand'
                }`}>
                  {link.icon}
                </div>
                
                <span className={`text-[9px] font-black uppercase tracking-[0.2em] hidden lg:block transition-all duration-500 ${
                  isActive ? 'opacity-100 translate-y-0 text-art-brand' : 'opacity-0 -translate-y-1'
                }`}>
                  {link.label}
                </span>

                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute -right-3 top-1/2 -translate-y-1/2 w-1 h-8 bg-art-brand rounded-full hidden lg:block"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </NavLink>
            </Magnetic>
          );
        })}
      </div>

      <div className="flex items-center gap-4 lg:flex-col lg:mt-auto lg:gap-8">
        <NavLink
          to="/profile"
          aria-label={t('nav.profile')}
          className={({ isActive }) =>
            `relative group p-4 rounded-full transition-all duration-500 ${
              isActive 
                ? 'bg-art-brand text-white shadow-xl shadow-art-brand/20' 
                : 'text-art-clay/40 hover:bg-art-rail hover:text-art-brand'
            }`
          }
        >
          <User size={22} />
        </NavLink>
      </div>
    </nav>
  );
}
