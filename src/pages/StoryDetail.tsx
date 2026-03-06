import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Post } from '../types';
import { motion, useScroll, useSpring } from 'motion/react';
import { Clock, Calendar, User, Share2, ArrowLeft, Heart, MessageCircle } from 'lucide-react';

export default function StoryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (slug) {
      api.posts.getBySlug(slug).then(data => {
        setPost(data);
        setLoading(false);
        window.scrollTo(0, 0);
        
        // Update SEO Meta Tags
        if (data) {
          document.title = `${data.title} | Narrative`;
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) {
            metaDesc.setAttribute('content', data.excerpt);
          } else {
            const meta = document.createElement('meta');
            meta.name = "description";
            meta.content = data.excerpt;
            document.head.appendChild(meta);
          }
        }
      });
    }
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center dark:text-zinc-100">Loading...</div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center dark:text-zinc-100">Post not found</div>;

  return (
    <div className="pt-20">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-emerald-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      <article>
        {/* Header */}
        <header className="max-w-4xl mx-auto px-6 py-16 text-center">
          <Link to="/stories" className="inline-flex items-center text-zinc-500 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 mb-8 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to Stories
          </Link>
          <div className="mb-6">
            <span className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-full uppercase tracking-wider">
              {post.category_name}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight dark:text-zinc-100">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-500 dark:text-zinc-400 text-sm">
            <span className="flex items-center"><User size={16} className="mr-2" /> Narrative Editorial</span>
            <span className="flex items-center"><Calendar size={16} className="mr-2" /> {new Date(post.created_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="flex items-center"><Clock size={16} className="mr-2" /> {post.reading_time} min read</span>
          </div>
        </header>

        {/* Cover Image */}
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <img 
            src={post.cover_image} 
            alt={post.title} 
            className="w-full h-[60vh] object-cover rounded-[2rem] shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6">
          <div className="markdown-body mb-20" dangerouslySetInnerHTML={{ __html: post.content }} />

          {/* Interaction */}
          <div className="border-y border-zinc-100 dark:border-zinc-800 py-8 mb-20 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button className="flex items-center text-zinc-500 dark:text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition-colors group">
                <Heart size={24} className="mr-2 group-hover:fill-current" /> 1.2k
              </button>
              <button className="flex items-center text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                <MessageCircle size={24} className="mr-2" /> 48
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Share</span>
              <button className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"><Share2 size={20} /></button>
            </div>
          </div>

          {/* Author Bio */}
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8 mb-24 border border-transparent dark:border-zinc-800">
            <img 
              src="https://picsum.photos/seed/author/200/200" 
              alt="Author" 
              className="w-24 h-24 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="text-xl font-bold mb-2 dark:text-zinc-100">Narrative Editorial</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Our editorial team is dedicated to bringing you the most compelling stories from around the world. We believe in the power of words to inspire, educate, and connect.
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
