import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { Post } from '../types';
import { Link } from 'react-router-dom';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length > 2) {
      setLoading(true);
      const timer = setTimeout(async () => {
        const posts = await api.posts.getAll({ status: 'published' });
        const filtered = posts.filter(p => 
          p.title.toLowerCase().includes(query.toLowerCase()) || 
          p.excerpt.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  // Prevent scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl p-6 md:p-20"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div className="text-2xl font-serif font-bold text-emerald-600">Search Narrative.</div>
              <button 
                onClick={onClose}
                className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="relative mb-12">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={32} />
              <input 
                autoFocus
                type="text" 
                placeholder="Type to search stories..." 
                className="w-full pl-20 pr-8 py-8 bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 text-3xl md:text-5xl font-serif text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="space-y-8 max-h-[60vh] overflow-y-auto pr-4 no-scrollbar">
              {loading ? (
                <div className="text-zinc-400 text-xl font-serif italic">Searching for magic...</div>
              ) : results.length > 0 ? (
                results.map(post => (
                  <motion.div 
                    key={post.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Link 
                      to={`/story/${post.slug}`} 
                      onClick={onClose}
                      className="group block p-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/30"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">{post.category_name}</span>
                          <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-emerald-600 transition-colors">{post.title}</h3>
                          <p className="text-zinc-500 dark:text-zinc-400 line-clamp-1">{post.excerpt}</p>
                        </div>
                        <ArrowRight className="text-zinc-300 group-hover:text-emerald-600 group-hover:translate-x-2 transition-all" size={24} />
                      </div>
                    </Link>
                  </motion.div>
                ))
              ) : query.length > 2 ? (
                <div className="text-zinc-400 text-xl font-serif italic">No stories found for "{query}"</div>
              ) : (
                <div className="text-zinc-400 text-xl font-serif italic">Start typing to explore...</div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
