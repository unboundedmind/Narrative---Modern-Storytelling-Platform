import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { Category, Post } from '../types';
import { Save, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { GoogleGenAI } from "@google/genai";

export default function PostEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Post>>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    cover_image: 'https://picsum.photos/seed/blog/1200/800',
    category_id: 1,
    status: 'draft',
    reading_time: 5
  });

  useEffect(() => {
    api.categories.getAll().then(setCategories);
    
    if (id) {
      api.posts.getAll().then(posts => {
        const post = posts.find(p => p.id === parseInt(id));
        if (post) setFormData(post);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [id]);

  const handleSave = async () => {
    if (!formData.title || !formData.slug) {
      alert('Title and Slug are required');
      return;
    }

    if (id) {
      await api.posts.update(parseInt(id), formData);
    } else {
      await api.posts.create(formData);
    }
    navigate('/admin/dashboard');
  };

  const generateSlug = () => {
    if (formData.title) {
      setFormData({
        ...formData,
        slug: formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
      });
    }
  };

  const generateWithAI = async () => {
    if (!formData.title) {
      alert('Please enter a title first to generate content.');
      return;
    }

    setGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Write a compelling storytelling blog post about: ${formData.title}. 
        The content should be in HTML format, using <p>, <h2>, <h3>, <blockquote>, and <ul> tags. 
        Make it around 500-800 words. Focus on an elegant, narrative style.`,
      });

      const content = response.text;
      if (content) {
        setFormData(prev => ({ ...prev, content }));
      }
    } catch (error) {
      console.error('AI Generation failed:', error);
      alert('Failed to generate content with AI. Please check your API key.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="p-8">Loading editor...</div>;

  return (
    <AdminLayout 
      title={id ? 'Edit Story' : 'Create New Story'} 
      subtitle={id ? 'Refine your narrative.' : 'Start a new journey.'}
      actions={
        <div className="flex items-center space-x-4">
          <button 
            onClick={generateWithAI}
            disabled={generating}
            className="px-4 py-2 bg-zinc-900 text-white rounded-xl font-bold flex items-center hover:bg-zinc-800 transition-all disabled:opacity-50"
          >
            {generating ? <Loader2 size={18} className="mr-2 animate-spin" /> : <Sparkles size={18} className="mr-2" />}
            AI Generate
          </button>
          <select 
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value as any})}
            className="px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-medium focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button 
            onClick={handleSave}
            className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold flex items-center hover:bg-emerald-700 transition-all"
          >
            <Save size={18} className="mr-2" /> Save Story
          </button>
        </div>
      }
    >
      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Editor */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
            <input 
              type="text" 
              placeholder="Story Title" 
              className="w-full text-4xl font-serif font-bold border-none focus:ring-0 placeholder:text-zinc-200 mb-6"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              onBlur={generateSlug}
            />
            <textarea 
              placeholder="Write your story here... (HTML supported)" 
              className="w-full min-h-[500px] text-lg border-none focus:ring-0 placeholder:text-zinc-200 resize-none"
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
            />
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
            <h3 className="font-bold text-lg border-b border-zinc-100 pb-4">Story Settings</h3>
            
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Slug</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-sm"
                value={formData.slug}
                onChange={(e) => setFormData({...formData, slug: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Category</label>
              <select 
                className="w-full px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-sm"
                value={formData.category_id}
                onChange={(e) => setFormData({...formData, category_id: parseInt(e.target.value)})}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Reading Time (min)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-sm"
                value={formData.reading_time}
                onChange={(e) => setFormData({...formData, reading_time: parseInt(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Excerpt</label>
              <textarea 
                className="w-full px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-sm min-h-[100px]"
                value={formData.excerpt}
                onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Cover Image URL</label>
              <div className="relative">
                <input 
                  type="text" 
                  className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-sm"
                  value={formData.cover_image}
                  onChange={(e) => setFormData({...formData, cover_image: e.target.value})}
                />
                <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              </div>
              {formData.cover_image && (
                <img src={formData.cover_image} className="mt-4 rounded-xl w-full h-32 object-cover border border-zinc-100" referrerPolicy="no-referrer" />
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
