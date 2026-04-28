import { useParams, useNavigate, Link } from 'react-router-dom';
import { useArtDetailViewModel } from '../../viewmodels/useArtDetailViewModel';
import { useArtViewModel } from '../../viewmodels/useArtViewModel';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Share2, Heart, Award, Sparkles, Wand2, BookOpen, 
  Loader2, Play, Volume2, Video 
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { getEnrichedDescription, getArtRecommendations } from '../../services/gemini';
import { Art } from '../../data/entities';
import { useLikes } from '../../hooks/useLikes';
import { useAuth } from '../../context/AuthContext';

import { Magnetic } from '../components/Magnetic';

export function ArtDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { artState } = useArtDetailViewModel(id);
  const { data: art, loading } = artState;
  
  const { user, login } = useAuth();
  const { isLiked, toggleLike, loading: likeLoading } = useLikes(id);
  
  const { artState: allArtsState } = useArtViewModel();
  const [enrichedDesc, setEnrichedDesc] = useState<string | null>(null);
  const [isEnriching, setIsEnriching] = useState(false);
  const [recommendations, setRecommendations] = useState<Art[]>([]);
  const [isRecommending, setIsRecommending] = useState(false);
  const [activeMedia, setActiveMedia] = useState<'none' | 'video' | 'audio'>('none');

  useEffect(() => {
    setActiveMedia('none');
    setEnrichedDesc(null);
  }, [id]);

  useEffect(() => {
    if (art && allArtsState.data.length > 0) {
      const fetchRecs = async () => {
        setIsRecommending(true);
        const recIds = await getArtRecommendations(art, allArtsState.data);
        const recs = allArtsState.data.filter(a => recIds.includes(a.id) && a.id !== art.id);
        setRecommendations(recs);
        setIsRecommending(false);
      };
      fetchRecs();
    }
  }, [art, allArtsState.data]);

  const handleEnrich = async () => {
    if (!art || isEnriching) return;
    setIsEnriching(true);
    const nameToEnrich = art.name || art.title;
    const enriched = await getEnrichedDescription(nameToEnrich, art.category, art.description);
    if (enriched) setEnrichedDesc(enriched);
    setIsEnriching(false);
  };

  const handleShare = async () => {
    if (!art) return;
    
    const shareTitle = art.name || art.title;
    const shareData = {
      title: shareTitle,
      text: `Check out this masterpiece: ${shareTitle} from ${art.category} archives.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback or alert if not supported
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert('Heritage link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  if (loading || !art) return (
  <div className="h-full flex items-center justify-center bg-art-bg">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-6"
      >
          <div className="relative w-20 h-20">
              <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-t border-art-brand/30 rounded-full"
              />
              <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 border-b border-art-clay rounded-full"
              />
              <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-[30%] bg-art-brand/10 rounded-full flex items-center justify-center"
              >
                  <Sparkles className="w-4 h-4 text-art-brand" />
              </motion.div>
          </div>
          <p className="font-serif italic text-art-clay text-lg tracking-wide animate-pulse">Consulting the cultural almanac...</p>
      </motion.div>
  </div>
  );

  return (
    <div className="h-full overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row bg-art-bg dark:bg-art-bg relative">
      {/* Visual Content - Enhanced with Parallax-like scale */}
      <div className="w-full lg:w-1/2 h-[50vh] md:h-[60vh] lg:h-full relative overflow-hidden bg-art-rail dark:bg-art-rail/20 shrink-0 flex items-center justify-center p-6 md:p-12 lg:p-24">
        <motion.div 
            initial={{ scale: 1.1, opacity: 0, rotate: 2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full relative"
            style={{ perspective: 2000 }}
        >
            <motion.div
                whileHover={{ rotateY: 10, rotateX: -5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full h-full rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(26,60,52,0.25)] bg-white dark:bg-art-rail/50 border border-art-border/20"
            >
                <motion.div
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                >
                    <img
                        src={art.imageUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800'}
                        className="w-full h-full object-cover lg:object-contain"
                        alt={art.name || art.title}
                    />
                </motion.div>
                
                {/* 3D Glass Light Hit */}
                <div 
                    className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" 
                    style={{ transform: 'translateZ(100px)' }}
                />
            </motion.div>
        </motion.div>
        
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
        
        <Magnetic>
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              onClick={() => navigate(-1)}
              className="absolute top-6 left-6 lg:top-12 lg:left-12 w-12 h-12 lg:w-20 lg:h-20 bg-art-bg dark:bg-zinc-900 rounded-full flex items-center justify-center text-art-ink shadow-2xl hover:scale-110 transition-transform z-10 border border-art-border/30 dark:border-zinc-700"
            >
            <ArrowLeft size={20} className="lg:hidden" />
            <ArrowLeft size={28} className="hidden lg:block" />
          </motion.button>
        </Magnetic>
      </div>

      {/* Info Content */}
      <div className="w-full lg:w-1/2 h-auto lg:h-full lg:overflow-y-auto p-6 md:p-12 lg:p-24 bg-art-bg dark:bg-zinc-900 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-start mb-8 lg:mb-20">
            <div className="relative">
              <div className="absolute -left-12 top-0 h-full hidden xl:block">
                  <div className="whitespace-nowrap -rotate-90 origin-top-left text-[9px] font-black uppercase tracking-[0.4em] text-art-clay/30">
                      IDENTIFIER: {id?.toUpperCase() || 'UNSET'}
                  </div>
              </div>
              <h2 className="font-serif text-[10px] lg:text-sm italic text-art-clay mb-2 uppercase tracking-[0.4em]">
                Certificate of Mastercraft
              </h2>
              <div className="flex items-center gap-3 text-art-brand">
                <Award size={16} className="text-art-terra" />
                <span className="text-[10px] lg:text-xs font-black uppercase tracking-[0.3em]">Museum Series Archives</span>
              </div>
            </div>
            <div className="flex gap-3 lg:gap-6">
              <Magnetic>
                <button 
                  onClick={() => user ? toggleLike() : login()}
                  disabled={likeLoading}
                  className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-art-border/50 dark:border-art-border/20 flex items-center justify-center transition-all bg-art-bg dark:bg-art-rail/50 shadow-sm ${isLiked ? 'text-art-terra border-art-terra shadow-art-terra/20' : 'text-stone-400 hover:text-art-terra hover:border-art-terra'}`}
                >
                  {likeLoading ? (
                    <Loader2 size={20} className="animate-spin text-art-brand" />
                  ) : (
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                  )}
                </button>
              </Magnetic>
              <Magnetic>
                <button 
                  onClick={handleShare}
                  className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-art-border/50 dark:border-zinc-700 flex items-center justify-center text-stone-400 hover:text-art-brand hover:border-art-brand transition-all bg-art-bg dark:bg-zinc-800 shadow-sm"
                >
                  <Share2 size={20} />
                </button>
              </Magnetic>
            </div>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-8xl lg:text-[11rem] text-art-ink leading-[0.9] md:leading-[0.8] tracking-tighter mb-10 lg:mb-20"
          >
            {(art?.name || art?.title || '').split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? 'text-art-terra italic block ml-12 lg:ml-24' : word === 'of' ? 'text-4xl lg:text-7xl align-middle italic opacity-30 mx-2' : ''}>
                    {word}{' '}
                </span>
            ))}
          </motion.h1>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-16 mb-12 lg:mb-24 px-1">
            <div className="border-l border-art-border/30 pl-6">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/30 mb-3 italic">Classification</p>
              <p className="font-serif text-2xl lg:text-4xl text-art-ink leading-none">{art.category}</p>
            </div>
            <div className="border-l border-art-border/30 pl-6">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/30 mb-3 italic">Heritage Status</p>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-art-terra shadow-[0_0_10px_var(--color-art-terra)]" />
                <p className="font-serif text-2xl lg:text-4xl text-art-ink leading-none">Pristine</p>
              </div>
            </div>
            <div className="hidden lg:block border-l border-art-border/30 pl-6">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/30 mb-3 italic">Region</p>
              <p className="font-serif text-2xl lg:text-4xl text-art-ink leading-none">Karnataka</p>
            </div>
          </div>

          <div className="prose prose-stone max-w-none text-stone-600 leading-relaxed space-y-6 mb-12 lg:mb-16 relative">
            <AnimatePresence mode="wait">
              {enrichedDesc ? (
                <motion.div
                  key="enriched"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-art-brand/5 p-6 rounded-2xl border border-art-brand/10 relative"
                >
                  <Sparkles className="absolute -top-3 -right-3 text-art-brand w-6 h-6" />
                  <p className="text-lg lg:text-xl font-serif italic text-art-ink leading-relaxed">
                    {enrichedDesc}
                  </p>
                  <button 
                    onClick={() => setEnrichedDesc(null)}
                    className="text-[10px] uppercase tracking-widest font-bold text-art-brand mt-4 hover:underline"
                  >
                    View Original Description
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="original"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-lg lg:text-xl">
                    {art.description || 'This exquisite masterpiece represents the pinnacle of traditional Karnataka craft. Every line and curve tells a story of generations of mastery, preserved through the dedication of master artisans and their guilds.'}
                  </p>
                  <button
                    onClick={handleEnrich}
                    disabled={isEnriching}
                    className="mt-6 flex items-center gap-2 px-4 py-2 bg-art-brand/10 text-art-brand rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-art-brand/20 transition-all disabled:opacity-50"
                  >
                    {isEnriching ? (
                      <>
                        <div className="w-3 h-3 border-2 border-art-brand/30 border-t-art-brand rounded-full animate-spin" />
                        Uncovering Lore...
                      </>
                    ) : (
                      <>
                        <Wand2 size={14} />
                        Enrich Description with AI
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Multimedia Stories */}
          {(art.videoUrl || art.audioUrl) && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 lg:mb-24"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-art-brand/10 flex items-center justify-center text-art-brand">
                  <Play size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/40 mb-1">Immersive Media</p>
                  <h3 className="font-serif text-3xl lg:text-4xl text-art-ink tracking-tight">Multimedia Stories</h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-8">
                {art.videoUrl && (
                  <button 
                    onClick={() => setActiveMedia('video')}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeMedia === 'video' ? 'bg-art-brand text-white shadow-lg' : 'bg-art-rail text-art-clay hover:bg-art-brand/10'}`}
                  >
                    <Video size={16} />
                    Process Film
                  </button>
                )}
                {art.audioUrl && (
                  <button 
                    onClick={() => setActiveMedia('audio')}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeMedia === 'audio' ? 'bg-art-brand text-white shadow-lg' : 'bg-art-rail text-art-clay hover:bg-art-brand/10'}`}
                  >
                    <Volume2 size={16} />
                    Audio Guide
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {activeMedia === 'video' && art.videoUrl && (
                  <motion.div 
                    key="video"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="aspect-video w-full rounded-[32px] overflow-hidden bg-black shadow-2xl border border-art-border/30"
                  >
                    <iframe 
                      src={art.videoUrl}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </motion.div>
                )}
                {activeMedia === 'audio' && art.audioUrl && (
                  <motion.div 
                    key="audio"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-10 bg-art-rail dark:bg-art-rail/50 rounded-[32px] border border-art-border/30"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-art-brand rounded-full flex items-center justify-center animate-pulse shadow-lg shadow-art-brand/30">
                        <Volume2 size={32} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-art-brand mb-1">Playing Commentary</p>
                        <h4 className="font-serif text-2xl mb-4">Chronicles of the {art.category}</h4>
                        <audio controls className="w-full h-10 accent-art-brand">
                          <source src={art.audioUrl} type="audio/mpeg" />
                        </audio>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {art.history && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 lg:mb-24"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-art-terra/10 flex items-center justify-center text-art-terra">
                  <BookOpen size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/40 mb-1">Legacy Records</p>
                  <h3 className="font-serif text-3xl lg:text-4xl text-art-ink tracking-tight">Historical Lineage</h3>
                </div>
              </div>
              <div className="p-6 md:p-14 bg-art-bg dark:bg-zinc-800 rounded-[40px] border border-art-border/30 dark:border-zinc-700 relative overflow-hidden group shadow-sm">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-art-terra/5 rounded-full blur-3xl -mr-24 -mt-24" />
                  <p className="text-stone-600 leading-relaxed italic relative z-10 text-xl font-serif">
                    "{art.history}"
                  </p>
                  <div className="mt-10 pt-10 border-t border-dashed border-art-border/50 flex items-center gap-6 text-[10px] uppercase tracking-[0.4em] font-black text-art-clay/40">
                      <div className="w-12 h-[1px] bg-art-clay/20" />
                      Verified Cultural Chronicle
                  </div>
              </div>
            </motion.div>
          )}

          {/* AI Recommendations */}
          <div className="mb-12 lg:mb-16">
            <h3 className="font-serif text-sm italic text-art-clay mb-6 flex items-center gap-2">
              <Sparkles size={16} />
              AI Recommendations
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {isRecommending ? (
                Array(2).fill(0).map((_, i) => (
                  <div key={i} className="h-32 bg-art-rail dark:bg-art-rail/50 animate-pulse rounded-2xl" />
                ))
              ) : (
                recommendations.map((rec, idx) => (
                  <motion.div
                    key={rec.id || `rec-${idx}`}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                        navigate(`/art/${rec.id}`);
                        setEnrichedDesc(null); // Reset for new item
                    }}
                    className="group cursor-pointer"
                  >
                    <div className="h-32 rounded-2xl overflow-hidden mb-2">
                      <img src={rec.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">{rec.category}</p>
                    <h4 className="font-serif text-sm text-art-ink truncate">{rec.name || rec.title}</h4>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="ceramic-card p-8 md:p-12 rounded-[40px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-art-rail/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-art-border/30 overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" alt="Custodian" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-art-clay/40 font-black mb-1">Preservation Custodian</p>
                  <h4 className="font-serif text-2xl lg:text-3xl text-art-ink">The Mysore Heritage Guild</h4>
                </div>
              </div>
              <p className="text-sm text-art-clay font-medium opacity-60 mb-10 leading-relaxed max-w-sm">
                Each acquisition supports the direct lineage of mastercraft. Connect with our curators to learn about the provenance of this archive.
              </p>
              <button className="w-full py-5 bg-art-ink text-white rounded-[2rem] font-bold text-[10px] tracking-[0.3em] uppercase hover:bg-art-brand transition-all shadow-xl hover:shadow-art-brand/20">
                Initiate Acquisition Protocol
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
