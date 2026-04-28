import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCommunityViewModel } from '../../viewmodels/useCommunityViewModel';
import { Camera, MapPin, Send, Loader2, Plus, X, MessageSquare, Heart, Share2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Magnetic } from '../components/Magnetic';

export function CommunityScreen() {
  const { posts, loading, createPost, isSubmitting } = useCommunityViewModel();
  const { user, login } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl || !caption) return;
    await createPost(imageUrl, caption, location);
    setShowCreateModal(false);
    setCaption('');
    setImageUrl('');
    setLocation('');
  };

  return (
    <div className="h-full overflow-y-auto bg-art-bg scroll-smooth">
      {/* Header */}
      <div className="p-8 lg:p-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div>
            <h1 className="font-serif text-6xl lg:text-8xl text-art-ink tracking-tight mb-4">Cultural Feed</h1>
            <p className="text-art-clay text-lg uppercase font-black tracking-[0.3em] opacity-60">Whispers of Heritage shared by the community</p>
          </div>
          
          <Magnetic>
            <button 
              onClick={() => user ? setShowCreateModal(true) : login()}
              className="px-8 py-4 bg-art-brand text-white rounded-2xl font-black text-[10px] tracking-[0.3em] uppercase hover:bg-art-terra transition-all shadow-xl flex items-center gap-3 whitespace-nowrap self-start"
            >
              <Plus size={16} />
              Share Your Journey
            </button>
          </Magnetic>
        </motion.div>

        {/* Feed Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="animate-spin text-art-brand" size={40} />
            <p className="text-art-clay font-black text-[10px] uppercase tracking-widest">Unrolling the archives...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, idx) => (
              <motion.div
                key={post.id || `post-${idx}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.1 }}
                className="ceramic-card group rounded-[48px] overflow-hidden"
              >
                {/* Post Image Container */}
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img 
                    src={post.imageUrl} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
                    alt={post.caption}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-art-brand/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {post.location && (
                    <div className="absolute bottom-8 left-8 flex items-center gap-3 text-white/90 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                        <MapPin size={12} className="text-white" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{post.location}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden ring-4 ring-art-rail/50 shadow-sm">
                      <img src={post.userAvatar} className="w-full h-full object-cover" alt={post.userName} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-art-ink tracking-[0.2em] uppercase">{post.userName}</h4>
                      <p className="text-[9px] text-art-clay italic opacity-40 mt-0.5">
                        {post.timestamp?.toDate ? post.timestamp.toDate().toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : 'Curated recently'}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-art-ink font-serif text-2xl leading-[1.3] mb-10 line-clamp-3 italic">
                    "{post.caption}"
                  </p>

                  <div className="flex items-center justify-between pt-8 border-t border-art-border/20">
                    <div className="flex items-center gap-8">
                      <button className="flex items-center gap-2.5 text-art-clay/40 hover:text-art-terra transition-all group/btn transform hover:scale-110">
                        <Heart size={20} className="group-hover/btn:fill-art-terra transition-colors" />
                        <span className="text-[11px] font-black tracking-widest leading-none">24</span>
                      </button>
                      <button className="flex items-center gap-2.5 text-art-clay/40 hover:text-art-brand transition-all group/btn transform hover:scale-110">
                        <MessageSquare size={20} className="transition-colors" />
                        <span className="text-[11px] font-black tracking-widest leading-none">8</span>
                      </button>
                    </div>
                    <button className="text-art-clay/40 hover:text-art-ink transition-all transform hover:rotate-12">
                      <Share2 size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-art-brand/20 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-art-bg dark:bg-art-bg w-full max-w-xl rounded-[48px] shadow-2xl overflow-hidden border border-art-border/30"
            >
              <div className="p-10">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="font-serif text-4xl text-art-ink">Share a Moment</h2>
                  <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-art-rail rounded-full transition-colors text-art-clay">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay ml-2">Image URL</label>
                    <div className="relative">
                      <input 
                        required
                        type="url" 
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-art-rail dark:bg-art-rail/20 border-none rounded-2xl px-6 py-4 text-art-ink placeholder:text-art-clay/30 focus:ring-2 ring-art-brand/20 transition-all"
                      />
                      <Camera className="absolute right-6 top-1/2 -translate-y-1/2 text-art-clay/40" size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay ml-2">Location (Optional)</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Hampi, Karnataka"
                        className="w-full bg-art-rail dark:bg-art-rail/20 border-none rounded-2xl px-6 py-4 text-art-ink placeholder:text-art-clay/30 focus:ring-2 ring-art-brand/20 transition-all"
                      />
                      <MapPin className="absolute right-6 top-1/2 -translate-y-1/2 text-art-clay/40" size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-art-clay ml-2">Story</label>
                    <textarea 
                      required
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Share the history behind this capture..."
                      rows={4}
                      className="w-full bg-art-rail dark:bg-art-rail/20 border-none rounded-3xl px-6 py-4 text-art-ink placeholder:text-art-clay/30 focus:ring-2 ring-art-brand/20 transition-all resize-none font-serif text-lg"
                    />
                  </div>

                  <Magnetic>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-5 bg-art-brand text-white rounded-2xl font-black text-[10px] tracking-[0.3em] uppercase hover:bg-art-terra transition-all shadow-xl flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                      {isSubmitting ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                      Chronicle Post
                    </button>
                  </Magnetic>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
