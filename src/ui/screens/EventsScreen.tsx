import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useEventViewModel } from '../../viewmodels/useEventViewModel';
import { Calendar, Clock, MapPin, Sparkles, Wand2, Ticket, CheckCircle2, Loader2 } from 'lucide-react';
import { getEventAISummary } from '../../services/gemini';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { registrationRepository, Registration } from '../../repositories/RegistrationRepository';

import { Magnetic } from '../components/Magnetic';

function EventAISummary({ event }: { event: any }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    const res = await getEventAISummary(event.title, event.type, event.description);
    if (res) setSummary(res);
    setIsLoading(false);
  };

  return (
    <div className="mt-6">
      <AnimatePresence mode="wait">
        {summary ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-art-brand/5 border-l-2 border-art-brand p-4 relative"
          >
            <Sparkles className="absolute -top-2 -right-2 text-art-brand w-4 h-4" />
            <p className="text-xs italic text-art-ink leading-relaxed">
              <span className="font-bold text-[10px] uppercase tracking-wider block mb-1 opacity-60">AI Insight:</span>
              {summary}
            </p>
          </motion.div>
        ) : (
          <motion.button
            key="generate-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex items-center gap-2 px-3 py-1.5 bg-art-rail dark:bg-art-rail/20 text-art-clay rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-art-brand/10 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-3 h-3 border-2 border-stone-300 border-t-stone-500 rounded-full animate-spin" />
                Refining Highlights...
              </>
            ) : (
              <>
                <Wand2 size={12} />
                Get AI Highlights
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EventsScreen() {
  const { eventState } = useEventViewModel();
  const { data: events, loading } = eventState;
  const { user } = useAuth();
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [userRegistrations, setUserRegistrations] = useState<Registration[]>([]);
  const [isBooking, setIsBooking] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      registrationRepository.getUserRegistrations(user.uid).then(regs => {
        if (regs) setUserRegistrations(regs);
      });
    }
  }, [user]);

  const handleRegister = async (eventId: string, eventTitle: string) => {
    if (!user) {
      alert("Please sign in to register for events.");
      return;
    }
    
    setIsBooking(eventId);
    try {
      await registrationRepository.create({
        userId: user.uid,
        itemId: eventId,
        itemType: 'event',
        itemName: eventTitle
      });
      const updated = await registrationRepository.getUserRegistrations(user.uid);
      if (updated) setUserRegistrations(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBooking(null);
    }
  };

  const isBooked = (eventId: string) => userRegistrations.some(r => r.itemId === eventId);

  const eventTypes = useMemo(() => {
    const types = (events || []).map(e => e.type);
    return Array.from(new Set(types)).sort();
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (!selectedType) return events || [];
    return (events || []).filter(e => e.type === selectedType);
  }, [events, selectedType]);

  return (
    <div className="h-full overflow-y-auto p-6 md:p-12 bg-art-bg transition-colors duration-300">
      <header className="mb-20 md:mb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
        <div className="flex-1">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            className="h-[1px] bg-art-clay mb-4"
          />
          <h2 className="font-serif text-sm md:text-base italic text-art-clay mb-2">Seasonal Festivities . 2026</h2>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-art-ink tracking-tight">
            Cultural <span className="text-art-terra italic">Events</span>
          </h1>
        </div>
        
        {/* Type Filters */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 lg:mb-4 px-2">
          <button
            key="filter-all"
            onClick={() => setSelectedType(null)}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all border ${
              selectedType === null 
                ? 'bg-art-brand text-white border-art-brand' 
                : 'bg-art-bg dark:bg-art-rail text-art-clay/60 border-art-border/30 dark:border-art-border/10 hover:border-art-brand/30'
            }`}
          >
            All Events
          </button>
          {eventTypes.map((type, i) => (
            <button
              key={`filter-btn-${type}-${i}`}
              onClick={() => setSelectedType(type === selectedType ? null : type)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all border ${
                selectedType === type 
                  ? 'bg-art-brand text-white border-art-brand' 
                  : 'bg-art-bg dark:bg-zinc-800 text-stone-400 border-stone-100 dark:border-zinc-700 hover:border-stone-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-col gap-32 pb-40">
        {loading ? (
          <div key="loading-state" className="flex flex-col items-center gap-4 py-20">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-t-2 border-art-brand rounded-full"
            />
            <p className="font-serif text-art-clay text-lg italic">Consulting the cultural almanac...</p>
          </div>
        ) : (
          filteredEvents.map((event, idx) => (
            <motion.div
              key={event.id ? `event-card-${event.id}` : `event-idx-${idx}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                  duration: 0.8, 
                  delay: (idx % 2) * 0.1,
                  ease: [0.16, 1, 0.3, 1] 
              }}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 group"
            >
              {/* Oversized Date Anchor */}
              <div className="lg:col-span-2 relative">
                <div className="sticky top-12 flex flex-row lg:flex-col items-baseline lg:items-start gap-2 text-art-ink">
                  <span className="font-serif text-8xl md:text-9xl text-art-border dark:text-art-rail/30 leading-none group-hover:text-art-terra transition-colors duration-500">
                    {new Date(event.startDate).getDate().toString().padStart(2, '0')}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-art-clay leading-none mb-1">
                      {new Date(event.startDate).toLocaleDateString('en-IN', { month: 'short' })}
                    </span>
                    <span className="font-sans text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-art-border dark:text-art-rail/30 leading-none">
                      2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="lg:col-span-4 rounded-[48px] overflow-hidden aspect-[4/5] bg-art-rail dark:bg-art-rail/50 shadow-2xl shadow-art-brand/5 relative group-hover:-translate-y-2 transition-transform duration-700">
                <img 
                  src={event.imageUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800'} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-art-brand/10 transition-opacity group-hover:opacity-0" />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-12 h-[1px] bg-art-terra" />
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-art-terra">
                    {event.type}
                  </span>
                </div>
                
                <h3 className="font-serif text-4xl md:text-6xl text-art-ink mb-6 leading-[1.1] tracking-tight">
                  {event.title}
                </h3>
                
                <p className="text-stone-500 text-sm md:text-lg max-w-xl leading-relaxed mb-8 opacity-70">
                  {event.description || 'Join us for a celebration of traditional arts and craft mastery. Experience the living heritage of Karnataka through workshops and performances.'}
                </p>
                
                <EventAISummary event={event} />

                <div className="flex flex-wrap items-center gap-10 mt-10 p-8 bg-art-bg/50 dark:bg-art-rail/50 backdrop-blur-sm rounded-[32px] border border-art-border/30 dark:border-art-border/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-art-bg dark:bg-art-bg shadow-sm flex items-center justify-center text-art-clay">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-widest text-[8px] opacity-40 mb-1">Schedule</p>
                      <p className="text-xs md:text-sm font-medium">9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-art-bg dark:bg-art-bg shadow-sm flex items-center justify-center text-art-clay">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-widest text-[8px] opacity-40 mb-1">Place</p>
                      <p className="text-xs md:text-sm font-medium">{event.location}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex items-center gap-8">
                  <Magnetic>
                    <button 
                      onClick={() => handleRegister(event.id, event.title)}
                      disabled={isBooked(event.id) || isBooking === event.id}
                      className={`px-12 py-5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all shadow-[0_20px_40px_rgba(26,60,52,0.2)] active:scale-95 flex items-center gap-2 ${
                        isBooked(event.id) 
                        ? 'bg-art-rail text-art-clay cursor-default shadow-none' 
                        : 'bg-art-brand text-white hover:bg-art-terra'
                      }`}
                    >
                      {isBooking === event.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : isBooked(event.id) ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <Ticket size={16} />
                      )}
                      {isBooked(event.id) ? t('btn.booked') : t('btn.book')}
                    </button>
                  </Magnetic>
                  <div className="hidden sm:block">
                     <p className="text-[10px] uppercase font-bold tracking-widest text-art-clay/40">Limited Slots <br /> Available Now</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
