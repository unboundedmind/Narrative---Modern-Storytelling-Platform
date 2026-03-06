import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Analytics, Post } from '../types';
import { FileText, Plus, Trash2, Edit, Eye, MessageSquare, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.analytics.get(),
      api.posts.getAll()
    ]).then(([anaData, postsData]) => {
      setAnalytics(anaData);
      setPosts(postsData);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this story?')) {
      await api.posts.delete(id);
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <AdminLayout 
      title="Welcome back, Admin" 
      subtitle="Here's what's happening with your stories today."
      actions={
        <Link 
          to="/admin/posts/new" 
          className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all"
        >
          <Plus size={20} className="mr-2" /> Create New Story
        </Link>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard icon={<FileText className="text-blue-500" />} label="Total Stories" value={analytics?.totalStories || 0} />
        <StatCard icon={<Eye className="text-emerald-500" />} label="Total Views" value={analytics?.totalViews || 0} />
        <StatCard icon={<MessageSquare className="text-purple-500" />} label="Comments" value={analytics?.totalComments || 0} />
        <StatCard icon={<Users className="text-orange-500" />} label="Subscribers" value="1,284" />
      </div>

      {/* Recent Posts Table */}
      <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">Recent Stories</h2>
          <Link to="/admin/posts" className="text-sm text-emerald-600 font-bold hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-50 text-zinc-400 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {posts.slice(0, 5).map(post => (
                <tr key={post.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 font-medium">{post.title}</td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{post.category_name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${post.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-600'}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{post.views}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{new Date(post.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button onClick={() => navigate(`/admin/posts/edit/${post.id}`)} className="p-2 text-zinc-400 hover:text-emerald-600 transition-colors">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => handleDelete(post.id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
      <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center mb-4">
        {icon}
      </div>
      <div className="text-zinc-400 text-sm font-medium mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
