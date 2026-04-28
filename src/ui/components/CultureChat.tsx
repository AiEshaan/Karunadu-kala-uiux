import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, MessageCircle, MapPin, Compass } from 'lucide-react';
import { chatWithGuide, ChatMessage, getItineraryRecommendations } from '../../services/gemini';

export function CultureChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        // Simplified reverse geocoding concept
        setUserLocation(`${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`);
      }, (err) => console.log("Location access denied", err));
    }
  }, [isOpen]);

  const handleSend = async (message?: string) => {
    const userMessage = message || input.trim();
    if (!userMessage || isLoading) return;

    if (!message) setInput('');
    const newUserMsg: ChatMessage = { role: 'user', parts: [{ text: userMessage }] };
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    let response: string | undefined;

    if (userMessage.toLowerCase().includes('itinerary') || userMessage.toLowerCase().includes('plan my day')) {
      response = await getItineraryRecommendations(userLocation, ['heritage', 'artisan crafts', 'history']);
    } else {
      response = await chatWithGuide(messages, userMessage);
    }
    
    const modelMsg: ChatMessage = { role: 'model', parts: [{ text: response || "" }] };
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 lg:bottom-10 lg:right-10 z-50 w-14 h-14 rounded-full bg-art-brand text-white shadow-xl flex items-center justify-center border-4 border-white dark:border-zinc-800 overflow-hidden"
      >
        <MessageCircle className="w-6 h-6" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-white"
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-40 right-6 lg:bottom-28 lg:right-10 z-50 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-art-bg dark:bg-art-bg rounded-3xl shadow-2xl border border-art-border/30 dark:border-art-border/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-art-brand text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold tracking-wide uppercase">Cultural Guide</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-white/70 font-medium">Online & Ready</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                id="close-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-art-rail/20 dark:bg-art-rail/5 no-scrollbar"
            >
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-art-brand/5 flex items-center justify-center">
                    <Bot className="w-8 h-8 text-art-brand" />
                  </div>
                  <div>
                    <h4 className="font-serif text-art-ink font-medium">Namaste!</h4>
                    <p className="text-xs text-art-clay opacity-60 mt-1 leading-relaxed">
                      I'm your AI guide to Karnataka's heritage. Ask me about Bidriware, Yakshagana, or fine silk from Mysore.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 w-full pt-4">
                    <button 
                      onClick={() => handleSend("Plan a cultural itinerary for me!")}
                      className="flex items-center gap-2 px-4 py-3 bg-art-bg dark:bg-art-rail/20 border border-art-border/30 rounded-xl text-[10px] font-black uppercase tracking-widest text-art-brand hover:bg-art-rail transition-colors"
                    >
                      <Compass size={14} />
                      Plan My Itinerary
                    </button>
                    <button 
                      onClick={() => handleSend("Suggest some hidden heritage sites")}
                      className="flex items-center gap-2 px-4 py-3 bg-art-bg dark:bg-art-rail/20 border border-art-border/30 rounded-xl text-[10px] font-black uppercase tracking-widest text-art-clay hover:bg-art-rail transition-colors"
                    >
                      <MapPin size={14} />
                      Hidden Gems
                    </button>
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div 
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-art-clay' : 'bg-art-brand'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-art-ink text-white dark:bg-art-rail rounded-tr-none' 
                        : 'bg-art-bg dark:bg-art-rail text-art-ink shadow-sm border border-art-border/30 dark:border-art-border/10 rounded-tl-none'
                    }`}>
                      {msg.parts[0].text}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-end">
                    <div className="w-8 h-8 rounded-full bg-art-brand flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex gap-1 p-3 bg-art-bg dark:bg-art-rail shadow-sm border border-art-border/30 dark:border-art-border/10 rounded-2xl rounded-tl-none">
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-art-border" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-art-border" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-art-border" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-art-bg dark:bg-art-bg border-t border-art-border/30 dark:border-art-border/10 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about a craft..."
                  className="w-full bg-art-rail/50 dark:bg-art-rail/20 border-none rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-art-brand/20 transition-all placeholder:text-art-clay/40"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1.5 p-2 bg-art-brand text-white rounded-xl hover:bg-art-brand/90 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[9px] text-center text-art-clay/40 mt-2">
                Powered by Gemini AI • Exploring Karnataka's Soul
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
