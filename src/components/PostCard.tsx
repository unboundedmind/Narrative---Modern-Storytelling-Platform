import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  featured?: boolean;
  key?: React.Key;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  if (featured) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative grid md:grid-cols-2 gap-8 bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-xl dark:hover:shadow-zinc-950/50 transition-all duration-500"
      >
        <div className="relative overflow-hidden h-64 md:h-full">
          <img 
            src={post.cover_image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 left-6">
            <span className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {post.category_name}
            </span>
          </div>
        </div>
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center text-zinc-400 dark:text-zinc-500 text-sm mb-4 space-x-4">
            <span className="flex items-center"><Clock size={14} className="mr-1" /> {post.reading_time} min read</span>
            <span>•</span>
            <span>{new Date(post.created_at).toLocaleDateString()}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400 transition-colors">
            {post.title}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
          <Link 
            to={`/story/${post.slug}`}
            className="inline-flex items-center text-emerald-600 dark:text-emerald-400 font-bold group/btn"
          >
            Read Full Story
            <ArrowRight className="ml-2 group-hover/btn:translate-x-2 transition-transform" size={20} />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 hover:shadow-lg dark:hover:shadow-zinc-950/50 transition-all duration-300"
    >
      <Link to={`/story/${post.slug}`} className="relative overflow-hidden aspect-[16/10]">
        <img 
          src={post.cover_image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-zinc-900 dark:text-zinc-100 text-[10px] font-bold rounded-full uppercase tracking-wider">
            {post.category_name}
          </span>
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-zinc-400 dark:text-zinc-500 text-xs mb-3 space-x-3">
          <span className="flex items-center"><Clock size={12} className="mr-1" /> {post.reading_time} min</span>
          <span>•</span>
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <Link to={`/story/${post.slug}`}>
          <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 line-clamp-2 flex-grow">
          {post.excerpt}
        </p>
        <Link 
          to={`/story/${post.slug}`}
          className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center group/link"
        >
          Read More
          <ArrowRight className="ml-1 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
