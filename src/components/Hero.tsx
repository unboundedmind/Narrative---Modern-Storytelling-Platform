import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Background elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-100 dark:bg-emerald-900/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            Welcome to Narrative
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[1.1] mb-8 text-zinc-900 dark:text-zinc-100">
            Stories That <span className="text-emerald-600 italic">Change</span> Perspective
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-lg leading-relaxed">
            Explore a collection of thought-provoking essays, fictional journeys, and life lessons crafted for the curious mind.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/stories" 
              className="px-8 py-4 bg-emerald-600 text-white rounded-full font-medium flex items-center group hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 dark:shadow-none"
            >
              Start Reading
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link 
              to="/about" 
              className="px-8 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-full font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
            >
              Our Story
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 bg-white dark:bg-zinc-900 p-4 rounded-3xl shadow-2xl dark:shadow-zinc-950/50 rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/seed/storytelling/800/1000" 
              alt="Storytelling" 
              className="rounded-2xl w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500 rounded-full -z-10 animate-pulse opacity-20" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 border-2 border-zinc-200 dark:border-zinc-800 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
