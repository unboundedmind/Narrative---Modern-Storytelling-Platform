import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Post, Category } from '../types';
import PostCard from '../components/PostCard';
import { Search, Filter } from 'lucide-react';

export default function StoriesList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    Promise.all([
      api.posts.getAll({ status: 'published' }),
      api.categories.getAll()
    ]).then(([postsData, catsData]) => {
      setPosts(postsData);
      setCategories(catsData);
      setLoading(false);
    });
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === '' || post.category_name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="pt-32 pb-24 min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 dark:text-zinc-100">Explore Stories</h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl">Dive into our library of narratives, essays, and insights.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={20} />
            <input 
              type="text" 
              placeholder="Search stories..." 
              className="w-full pl-12 pr-6 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
            <button 
              onClick={() => setSelectedCategory('')}
              className={`px-6 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === '' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500'}`}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-6 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === cat.name ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-80 bg-zinc-200 dark:bg-zinc-800 animate-pulse rounded-2xl" />)}
          </div>
        ) : (
          <>
            {filteredPosts.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-[2rem] border border-dashed border-zinc-300 dark:border-zinc-800">
                <p className="text-zinc-400 dark:text-zinc-500 text-lg">No stories found matching your criteria.</p>
                <button 
                  onClick={() => {setSearch(''); setSelectedCategory('');}}
                  className="mt-4 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
