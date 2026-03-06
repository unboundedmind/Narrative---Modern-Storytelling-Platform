import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Post } from '../types';
import Hero from '../components/Hero';
import PostCard from '../components/PostCard';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.posts.getAll({ status: 'published' }).then(data => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  const featuredPost = posts[0];
  const otherPosts = posts.slice(1, 4);
  const latestPosts = posts.slice(4);

  return (
    <main className="bg-white dark:bg-zinc-950 transition-colors duration-300">
      <Hero />

      {/* Featured Section */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-4 dark:text-zinc-100">Featured Stories</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Handpicked narratives that deserve your attention.</p>
            </div>
            <Link to="/stories" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline mb-2">View All Stories</Link>
          </div>

          {loading ? (
            <div className="grid gap-8">
              <div className="h-96 bg-zinc-200 dark:bg-zinc-800 animate-pulse rounded-3xl" />
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map(i => <div key={i} className="h-64 bg-zinc-200 dark:bg-zinc-800 animate-pulse rounded-2xl" />)}
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {featuredPost && <PostCard post={featuredPost} featured />}
              
              <div className="grid md:grid-cols-3 gap-8">
                {otherPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-zinc-900 dark:bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40rem] font-serif italic">"</div>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <blockquote className="text-4xl md:text-6xl font-serif italic leading-tight mb-12">
              "A story is not just a sequence of events, but a mirror reflecting the hidden truths of our own existence."
            </blockquote>
            <cite className="text-emerald-400 font-mono uppercase tracking-widest not-italic">— Elena Vance</cite>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-emerald-600 dark:bg-emerald-700 rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Join the Narrative.</h2>
              <p className="text-emerald-100 text-lg">Subscribe to our newsletter and get the latest stories delivered straight to your inbox every Sunday.</p>
            </div>
            <form className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all min-w-[300px]"
              />
              <button className="px-8 py-4 bg-white text-emerald-600 dark:text-emerald-700 font-bold rounded-full hover:bg-zinc-100 transition-all whitespace-nowrap">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
