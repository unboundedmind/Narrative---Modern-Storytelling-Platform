import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Comment } from '../types';
import { Trash2, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import AdminLayout from './AdminLayout';

export default function AdminComments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we'd have an api.comments.getAll()
    // For now, let's mock some data or fetch if available
    api.posts.getAll().then(async (posts) => {
      const allComments: Comment[] = [];
      for (const post of posts) {
        const postComments = await api.comments.getByPostId(post.id);
        allComments.push(...postComments);
      }
      setComments(allComments);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this comment?')) {
      await api.comments.delete(id);
      setComments(comments.filter(c => c.id !== id));
    }
  };

  const handleStatusChange = async (id: number, status: 'approved' | 'pending') => {
    // Mocking status update as it's not in the current API
    setComments(comments.map(c => c.id === id ? { ...c, status } : c));
  };

  return (
    <AdminLayout 
      title="Comment Management" 
      subtitle="Moderate the conversation around your stories."
    >
      <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-50 text-zinc-400 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Comment</th>
                <th className="px-6 py-4">Story</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {comments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                    <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No comments found.</p>
                  </td>
                </tr>
              ) : (
                comments.map(comment => (
                  <tr key={comment.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium">{comment.author_name}</div>
                      <div className="text-xs text-zinc-400">{comment.author_email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-zinc-600 line-clamp-2 max-w-md">{comment.content}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Post #{comment.post_id}</td>
                    <td className="px-6 py-4 text-sm text-zinc-400">{new Date(comment.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleStatusChange(comment.id, 'approved')}
                          className="p-2 text-zinc-400 hover:text-emerald-600 transition-colors"
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>
                        <button 
                          onClick={() => handleStatusChange(comment.id, 'pending')}
                          className="p-2 text-zinc-400 hover:text-orange-500 transition-colors"
                          title="Mark as Pending"
                        >
                          <XCircle size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(comment.id)}
                          className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
