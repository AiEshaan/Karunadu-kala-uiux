import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useWorkshopViewModel } from '../../viewmodels/useWorkshopViewModel';
import { User, GraduationCap, MapPin, Sparkles, BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { registrationRepository, Registration } from '../../repositories/RegistrationRepository';
import { Magnetic } from '../components/Magnetic';

export function WorkshopsScreen() {
  const { workshopState } = useWorkshopViewModel();
  const { data: workshops, loading } = workshopState;
  const { user } = useAuth();
  const { t } = useLanguage();
  const [userRegistrations, setUserRegistrations] = useState<Registration[]>([]);
  const [isBooking, setIsBooking] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      registrationRepository.getUserRegistrations(user.uid).then(regs => {
        if (regs) setUserRegistrations(regs);
      });
    }
  }, [user]);

  const handleApply = async (workshopId: string, workshopTitle: string) => {
    if (!user) {
      alert("Please sign in to apply for mentorship.");
      return;
    }
    
    setIsBooking(workshopId);
    try {
      await registrationRepository.create({
        userId: user.uid,
        itemId: workshopId,
        itemType: 'workshop',
        itemName: workshopTitle
      });
      const updated = await registrationRepository.getUserRegistrations(user.uid);
      if (updated) setUserRegistrations(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBooking(null);
    }
  };

  const isBooked = (workshopId: string) => userRegistrations.some(r => r.itemId === workshopId);

  return (
    <div id="workshops-screen" className="h-full overflow-y-auto p-6 md:p-12 lg:p-20 bg-art-bg bg-[radial-gradient(circle_at_top_right,rgba(191,79,38,0.02),transparent)]">
      <header id="workshops-header" className="mb-20 md:mb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-art-border/30 pb-12">
        <div className="flex-1">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            className="h-[1px] bg-art-clay mb-4"
          />
          <h2 className="font-serif text-sm md:text-base italic text-art-clay mb-2">Mastery & Mentorship . Artisan Guilds</h2>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-art-ink tracking-tight leading-none">
            Sacred <span className="text-art-terra italic">Knowledge</span>
          </h1>
        </div>
        <div className="max-w-xs">
            <p className="text-sm text-art-clay font-medium leading-relaxed opacity-60 italic">
                Preserving ancient techniques through direct transmission from master to apprentice.
            </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 pb-40">
        {loading ? (
          <div key="loading-workshops" className="flex items-center gap-4 py-20 lg:col-span-2">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-t-2 border-art-brand rounded-full"
            />
            <p className="font-serif text-lg text-art-clay animate-pulse">Summoning the artisan masters...</p>
          </div>
        ) : (workshops || []).map((workshop, idx) => (
          <motion.div
            key={workshop.id || `workshop-idx-${idx}`}
            id={`workshop-card-${workshop.id || idx}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
                duration: 0.8, 
                delay: (idx % 2) * 0.1,
                ease: [0.16, 1, 0.3, 1] 
            }}
            className="group relative"
          >
            {/* Index Number */}
            <div className="absolute -left-4 -top-4 font-serif text-6xl text-art-border opacity-20 pointer-events-none group-hover:text-art-terra group-hover:opacity-100 transition-all">
                {(idx + 1).toString().padStart(2, '0')}
            </div>

            <div className="p-10 md:p-14 bg-art-bg dark:bg-art-bg rounded-[48px] md:rounded-[64px] border border-art-border/30 dark:border-art-border/20 flex flex-col h-full hover:shadow-[0_40px_80px_-20px_rgba(26,60,52,0.1)] transition-all duration-700 relative overflow-hidden">
                {/* Decorative Pattern Overlay */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-art-brand/5 rounded-full blur-3xl -mr-32 -mt-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="flex justify-between items-start mb-10 md:mb-12 relative z-10">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-art-rail dark:bg-art-rail/20 rounded-3xl md:rounded-[32px] flex items-center justify-center text-art-brand dark:text-art-ink border border-art-border/30 dark:border-art-border/10 group-hover:bg-art-brand group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm">
                        <GraduationCap size={36} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className="px-5 py-2 border border-art-terra/20 text-art-terra rounded-full text-[10px] font-black uppercase tracking-[0.3em] bg-art-terra/5">
                            {workshop.artType}
                        </span>
                        <div className="flex items-center gap-2 text-[9px] font-bold text-art-clay opacity-40 uppercase tracking-widest">
                            <Sparkles size={10} />
                            <span>Legacy Program</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 relative z-10">
                    <h3 className="font-serif text-4xl md:text-5xl text-art-ink mb-6 leading-tight group-hover:text-art-brand transition-colors">
                        {workshop.title}
                    </h3>
                    <p className="text-art-clay text-base md:text-lg leading-relaxed mb-12 opacity-80">
                        Master the traditional methods of {workshop.artType} as preserved through generations. Our intensive workshops provide restricted access to heritage secrets and techniques passed down through direct mentorship.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-dashed border-art-border/50 pt-10">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay/40 mb-2">Lead Mentor</p>
                            <div className="flex items-center gap-4 text-sm md:text-base text-art-ink">
                                <div className="w-10 h-10 rounded-full bg-art-brand/10 flex items-center justify-center text-art-brand">
                                    <User size={18} />
                                </div>
                                <span className="font-serif text-xl tracking-tight">{workshop.instructorName}</span>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay/40 mb-2">Session Venue</p>
                            <div className="flex items-center gap-4 text-sm md:text-base text-art-ink">
                                <div className="w-10 h-10 rounded-full bg-art-clay/10 flex items-center justify-center text-art-clay">
                                    <MapPin size={18} />
                                </div>
                                <span className="font-serif text-xl tracking-tight">{workshop.location}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-14 relative z-10">
                    <Magnetic>
                        <button 
                            id={`apply-mentorship-${workshop.id || idx}`} 
                            disabled={isBooked(workshop.id) || isBooking === workshop.id}
                            onClick={() => handleApply(workshop.id, workshop.title)}
                            className={`w-full py-6 md:py-8 rounded-3xl md:rounded-[40px] font-black text-xs md:text-sm tracking-[0.3em] uppercase transition-all shadow-[0_20px_40px_rgba(26,60,52,0.2)] flex items-center justify-center gap-4 active:scale-[0.98] ${
                                isBooked(workshop.id)
                                ? 'bg-art-rail text-art-clay cursor-default shadow-none'
                                : 'bg-art-brand text-white hover:bg-art-terra'
                            }`}
                        >
                            {isBooking === workshop.id ? (
                                <Loader2 size={20} className="animate-spin" />
                            ) : isBooked(workshop.id) ? (
                                <CheckCircle2 size={20} />
                            ) : (
                                <BookOpen size={20} />
                            )}
                            {isBooked(workshop.id) ? t('btn.booked') : t('btn.join')}
                        </button>
                    </Magnetic>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
