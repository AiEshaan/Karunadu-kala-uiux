import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { useArtViewModel } from '../../viewmodels/useArtViewModel';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight, Search } from 'lucide-react';
import React, { useRef } from 'react';
import { Magnetic } from '../components/Magnetic';
import { useLanguage } from '../../context/LanguageContext';

function TiltCard({ children, className }: { children: React.ReactNode, className?: string, key?: React.Key }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { stiffness: 300, damping: 30 });

  function onMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ExploreScreen() {
  const { artState, searchQuery, selectedCategory, handleSearch, handleCategorySelect } = useArtViewModel();
  const { data: arts, loading } = artState;
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  
  const categories = ['All Traditions', 'Dance', 'Music', 'Craft', 'Drama', 'Visual Art'];
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const headerY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="h-full overflow-y-auto no-scrollbar relative p-6 md:p-12 lg:p-20 bg-transparent">
      {loading ? (
        <div key="loading-explorer" className="h-full flex items-center justify-center bg-transparent">
            <div className="flex flex-col items-center gap-4">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-t-2 border-art-brand dark:border-art-ink rounded-full"
                />
                <p className="font-serif text-art-clay animate-pulse">Curating the cultural archives...</p>
            </div>
        </div>
      ) : (
        <>
          <motion.header 
            style={{ y: headerY, opacity: headerOpacity }}
            className="mb-16 md:mb-24 relative z-10"
          >
            <div className="flex items-center gap-4 mb-4">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: 60 }}
                    className="h-[1px] bg-art-clay"
                />
                <motion.h2 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-serif text-sm italic text-art-clay"
                >
                    Heritage of Karnataka
                </motion.h2>
            </div>

            <div className="relative flex flex-col lg:flex-row items-end lg:items-center gap-12">
                <div className="flex-1 relative">
                    {/* Vertical Micro-label */}
                    <div className="hidden lg:block absolute -left-12 top-0 h-full">
                        <div className="sticky top-0 whitespace-nowrap origin-top-left -rotate-90 translate-y-32">
                            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-art-clay/30">
                                ARCHIVE . 2026 . KARUNADA KALA
                            </span>
                        </div>
                    </div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="font-serif text-8xl md:text-[10rem] lg:text-[16rem] text-art-ink leading-[0.8] tracking-tighter mb-12 drop-shadow-sm"
                    >
                        {t('explore.title')}
                    </motion.h1>
                    
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
                        <Magnetic>
                            <motion.div
                                initial={{ scale: 0, opacity: 0, rotate: -20 }}
                                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                                transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
                                className="group relative inline-flex flex-col items-center justify-center p-10 bg-art-brand text-white rounded-full shadow-[0_30px_60px_-10px_rgba(26,60,52,0.4)] cursor-pointer overflow-hidden"
                            >
                                <motion.div 
                                    className="absolute inset-0 bg-gradient-to-tr from-art-terra/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                />
                                <Sparkles className="w-6 h-6 mb-1 text-art-gold z-10" />
                                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-center whitespace-nowrap leading-tight z-10">Cultural<br/>Legacy</span>
                            </motion.div>
                        </Magnetic>
 
                        <div className="max-w-xs">
                             <p className="text-sm text-art-clay font-medium leading-relaxed opacity-60">
                                {t('explore.subtitle')}
                             </p>
                        </div>
                    </div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="w-full lg:w-1/2 flex justify-center items-center py-12"
                >
                    <div className="relative group/logo">
                        <div className="absolute inset-0 bg-art-brand/20 blur-[100px] rounded-full scale-150 animate-pulse" />
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: -2 }}
                            className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-[80px] overflow-hidden shadow-[0_30px_60px_-12px_rgba(26,60,52,0.3)] border-8 border-white/50 dark:border-art-rail/50 backdrop-blur-sm"
                        >
                            <img 
                                src="/logo.webp" 
                                alt="Karunada Kala" 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1582555172866-f73bb126c739?w=800';
                                }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
          </motion.header>

          <div className="flex items-center gap-6 mb-12 opacity-30">
                <div className="h-[1px] flex-1 bg-art-ink" />
                <Sparkles className="w-4 h-4" />
                <div className="h-[1px] flex-1 bg-art-ink" />
          </div>

          {/* Search and Filters */}
          <div className="mb-20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="relative w-full md:w-96 group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-art-clay/40 group-focus-within:text-art-brand transition-colors">
                    <Search size={20} />
                </div>
                <input
                    id="search-traditions"
                    type="text"
                    placeholder={t('explore.search')}
                    aria-label={t('explore.search')}
                    className="w-full h-14 pl-12 pr-6 bg-art-bg dark:bg-zinc-800 border border-art-border/30 dark:border-zinc-700 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-art-brand/5 focus:border-art-brand outline-none transition-all shadow-sm text-art-ink"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                />
            </div>

            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 px-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategorySelect(cat)}
                        aria-label={`Filter by ${cat}`}
                        className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all border ${
                            selectedCategory === cat 
                            ? 'bg-art-brand text-white border-art-brand shadow-md' 
                            : 'bg-art-bg dark:bg-zinc-800 text-art-clay/40 border-art-border/50 dark:border-zinc-700 hover:border-art-brand/30'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {(arts || []).map((art, index) => (
              <TiltCard
                key={art.id || `explore-art-${index}`}
                className="group"
              >
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ 
                        duration: 0.8, 
                        delay: (index % 3) * 0.1,
                        ease: [0.215, 0.61, 0.355, 1]
                    }}
                >
                    <Link to={`/art/${art.id}`} className="block relative">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[48px] mb-8 bg-art-rail dark:bg-art-rail/50 shadow-sm transition-transform duration-500 group-hover:-translate-y-2 grayscale-[20%] group-hover:grayscale-0"
                             style={{ transform: 'translateZ(50px)' }}>
                            <img
                            src={art.imageUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800'}
                            alt={art.name || art.title}
                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                            />
                            
                            {/* Overlay Details */}
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-art-brand/80 via-art-brand/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">View Piece</p>
                                        <h4 className="text-white font-serif text-lg">Detailed Archives</h4>
                                    </div>
                                    <Magnetic>
                                        <div className="w-12 h-12 rounded-full bg-art-bg dark:bg-art-rail flex items-center justify-center text-art-brand shadow-lg">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </div>
                                    </Magnetic>
                                </div>
                            </div>
                        </div>

                        <div className="px-2" style={{ transform: 'translateZ(30px)' }}>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-8 h-[1px] bg-art-terra" />
                                <p className="text-[10px] text-art-terra uppercase tracking-[0.3em] font-bold">
                                    {art.category}
                                </p>
                            </div>
                            <h3 className="font-serif text-3xl text-art-ink leading-tight group-hover:text-art-brand transition-colors duration-300">
                                {art.name || art.title}
                            </h3>
                        </div>
                    </Link>
                </motion.div>
              </TiltCard>
            ))}
          </div>

          {/* Decorative footer element */}
          <footer className="mt-40 mb-20 text-center">
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="inline-flex flex-col items-center text-stone-300"
                >
                    <div className="w-[1px] h-20 bg-art-border/30 mb-6" />
                    <p className="font-serif italic text-sm">End of curated list</p>
                </motion.div>
          </footer>
        </>
      )}
    </div>
  );
}
