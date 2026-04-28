import { motion } from 'motion/react';
import { useArtViewModel } from '../../viewmodels/useArtViewModel';
import { User, Heart, Settings, LogOut, ShieldCheck, Sparkles, BookOpen, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Magnetic } from '../components/Magnetic';
import { useAuth } from '../../context/AuthContext';

export function ProfileScreen() {
  const { artState } = useArtViewModel();
  const { user, login, logout } = useAuth();
  const { data: arts } = artState;

  if (!user) {
    return (
      <div className="h-full flex items-center justify-center bg-art-bg p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md p-12 bg-art-bg dark:bg-art-bg rounded-[48px] border border-art-border/30 shadow-xl"
        >
          <div className="w-20 h-20 bg-art-brand/10 rounded-full flex items-center justify-center mx-auto mb-8 text-art-brand">
            <User size={40} />
          </div>
          <h2 className="font-serif text-4xl text-art-ink mb-4">Join the Guild</h2>
          <p className="text-art-clay mb-10 leading-relaxed">Sign in with your Google account to save your favorite artworks and enroll in heritage workshops.</p>
          <Magnetic>
            <button 
              onClick={login}
              className="px-10 py-5 bg-art-brand text-white rounded-2xl font-black text-[10px] tracking-[0.3em] uppercase hover:bg-art-terra transition-all shadow-lg flex items-center gap-4 mx-auto"
            >
              <LogIn size={16} />
              Sign in with Google
            </button>
          </Magnetic>
        </motion.div>
      </div>
    );
  }

  // Real user data from auth
  const userData = {
    name: user.displayName || "Art Patron",
    email: user.email || "",
    memberSince: user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : "Nov 2025",
    avatar: user.photoURL || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
    role: "Patron of Arts"
  };

  // Mock favorites - just taking the first two arts for demonstration
  const favoriteArts = arts?.slice(0, 2) || [];

  return (
    <div id="profile-screen" className="h-full overflow-y-auto p-6 md:p-12 lg:p-20 bg-art-bg">
      <header id="profile-header" className="mb-20 md:mb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-art-border/30 pb-12">
        <div>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            className="h-[1px] bg-art-clay mb-4"
          />
          <h3 className="font-serif text-sm md:text-base italic text-art-clay mb-2 uppercase tracking-[0.4em]">Personal Archives . Curator</h3>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-art-ink tracking-tighter leading-none">
            Collector <span className="text-art-terra italic">Cabinet</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <Magnetic>
            <button id="settings-button" className="w-16 h-16 rounded-full bg-art-bg dark:bg-art-rail/20 border border-art-border/50 dark:border-art-border/10 text-art-clay hover:text-art-brand hover:border-art-brand transition-all flex items-center justify-center shadow-sm">
                <Settings size={22} />
            </button>
          </Magnetic>
          <Magnetic>
            <button 
              id="logout-button" 
              onClick={logout}
              className="w-16 h-16 rounded-full bg-art-bg dark:bg-art-rail/20 border border-art-border/50 text-art-clay hover:text-red-500 hover:border-red-500 transition-all flex items-center justify-center shadow-sm"
            >
                <LogOut size={22} />
            </button>
          </Magnetic>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-40">
        {/* User Card */}
        <div className="lg:col-span-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 md:p-14 bg-art-bg dark:bg-art-bg rounded-[64px] border border-art-border/30 dark:border-art-border/20 shadow-[0_40px_80px_-20px_rgba(26,60,52,0.1)] relative overflow-hidden group"
          >
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-art-brand/5 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="relative mb-10 group/avatar">
                <div className="absolute inset-0 bg-art-brand animate-pulse blur-2xl opacity-20 rounded-full scale-125" />
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-[56px] md:rounded-[80px] overflow-hidden ring-8 ring-art-bg shadow-xl group-hover/avatar:rotate-2 transition-transform duration-500">
                    <img src={userData.avatar} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 p-4 bg-art-terra text-white rounded-2xl shadow-xl">
                    <ShieldCheck size={28} />
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <h3 className="font-serif text-4xl md:text-5xl text-art-ink tracking-tight">{userData.name}</h3>
                <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-art-brand" />
                    <p className="text-art-clay font-black text-[10px] md:text-xs uppercase tracking-[0.4em]">
                        {userData.role}
                    </p>
                </div>
              </div>
              
              <div className="w-full pt-10 border-t border-dashed border-art-border/50 space-y-6">
                <div className="flex flex-col items-center gap-1">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay/40">Credential Archive</span>
                   <span className="text-art-ink font-serif text-xl tracking-tight">{userData.email}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay/40">Loyalty Established</span>
                   <span className="text-art-ink font-serif text-xl tracking-tight">{userData.memberSince}</span>
                </div>
              </div>

              <div className="mt-12 w-full">
                <Magnetic>
                    <button id="edit-profile-button" className="w-full py-5 bg-art-brand text-white rounded-3xl font-black text-[10px] tracking-[0.3em] uppercase hover:bg-art-terra transition-all shadow-lg active:scale-[0.98]">
                        Edit Profile Details
                    </button>
                </Magnetic>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Collections */}
        <div className="lg:col-span-8 space-y-24 md:space-y-32">
          <section>
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-[24px] bg-art-terra/10 flex items-center justify-center text-art-terra">
                  <Heart size={28} fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/40 mb-1">Collection I</p>
                  <h2 className="font-serif text-4xl md:text-5xl text-art-ink tracking-tight">Saved Artifacts</h2>
                </div>
              </div>
              <Link to="/explore" className="hidden sm:block text-[10px] font-black uppercase tracking-[0.3em] text-art-brand hover:text-art-terra transition-colors underline underline-offset-8">
                Discover More
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {favoriteArts.length > 0 ? favoriteArts.map((art, idx) => (
                <motion.div
                  key={art.id || `fav-art-${idx}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link to={`/art/${art.id}`} className="group block relative">
                    <div className="relative aspect-[16/10] rounded-[48px] overflow-hidden mb-6 bg-art-rail dark:bg-art-rail/50 shadow-lg group-hover:-translate-y-2 transition-transform duration-700">
                      <img src={art.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                      <div className="absolute top-6 right-6 p-3 bg-art-bg dark:bg-art-rail rounded-full text-art-terra shadow-xl">
                        <Heart size={18} fill="currentColor" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="w-8 h-[1px] bg-art-terra" />
                        <p className="text-[10px] uppercase font-black tracking-[0.3em] text-art-terra">{art.category}</p>
                    </div>
                    <h4 className="font-serif text-2xl md:text-3xl text-art-ink group-hover:text-art-brand transition-colors tracking-tight">{art.name || art.title}</h4>
                  </Link>
                </motion.div>
              )) : (
                <div className="col-span-1 md:col-span-2 p-16 md:p-24 bg-art-bg/50 dark:bg-art-rail/20 rounded-[64px] border border-dashed border-art-border/30">
                  <Sparkles className="w-12 h-12 text-art-border/50 mx-auto mb-6" />
                  <p className="text-stone-400 font-serif text-2xl md:text-3xl italic mb-4">Your private collection awaits its first addition.</p>
                  <Link to="/explore" className="inline-block mt-4 text-[10px] font-black uppercase tracking-[0.4em] text-art-brand hover:text-art-terra transition-colors underline underline-offset-8">
                    Discover Ancient Treasures
                  </Link>
                </div>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-6 mb-12">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-[24px] bg-art-brand/10 flex items-center justify-center text-art-brand">
                  <BookOpen size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-art-clay/40 mb-1">Collection II</p>
                  <h2 className="font-serif text-4xl md:text-5xl text-art-ink tracking-tight">Guild Applications</h2>
                </div>
            </div>
            <div className="p-16 md:p-24 bg-art-bg/50 dark:bg-art-rail/20 rounded-[64px] border border-dashed border-art-border/50 text-center">
                <p className="text-stone-400 font-serif text-2xl md:text-3xl italic mb-8">No active mentorships found in your record.</p>
                <Magnetic>
                    <Link to="/workshops" className="inline-block px-12 py-5 bg-art-brand text-white rounded-full text-[11px] font-black uppercase tracking-[0.3em] hover:bg-art-terra transition-all shadow-xl">
                        View Artisan Guilds
                    </Link>
                </Magnetic>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
