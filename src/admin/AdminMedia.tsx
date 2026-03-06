import { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Copy, ExternalLink } from 'lucide-react';
import AdminLayout from './AdminLayout';

interface MediaItem {
  id: string;
  url: string;
  name: string;
  size: string;
  date: string;
}

export default function AdminMedia() {
  const [media, setMedia] = useState<MediaItem[]>([
    { id: '1', url: 'https://picsum.photos/seed/1/800/600', name: 'mountain-sunset.jpg', size: '1.2 MB', date: '2024-03-10' },
    { id: '2', url: 'https://picsum.photos/seed/2/800/600', name: 'forest-path.jpg', size: '850 KB', date: '2024-03-11' },
    { id: '3', url: 'https://picsum.photos/seed/3/800/600', name: 'city-lights.jpg', size: '2.1 MB', date: '2024-03-12' },
    { id: '4', url: 'https://picsum.photos/seed/4/800/600', name: 'ocean-waves.jpg', size: '1.5 MB', date: '2024-03-13' },
  ]);

  const [newUrl, setNewUrl] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = () => {
    if (newUrl) {
      const newItem: MediaItem = {
        id: Date.now().toString(),
        url: newUrl,
        name: newUrl.split('/').pop() || 'new-image.jpg',
        size: 'Unknown',
        date: new Date().toISOString().split('T')[0]
      };
      setMedia([newItem, ...media]);
      setNewUrl('');
      setShowAdd(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this image from the library?')) {
      setMedia(media.filter(m => m.id !== id));
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('URL copied to clipboard!');
  };

  return (
    <AdminLayout 
      title="Media Library" 
      subtitle="Manage your story images and assets."
      actions={
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center hover:bg-emerald-700 transition-all"
        >
          <Plus size={20} className="mr-2" /> Add Media
        </button>
      }
    >
      {showAdd && (
        <div className="mb-10 bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-lg font-bold mb-4">Add New Media</h3>
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Enter image URL..." 
              className="flex-grow px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
            />
            <button 
              onClick={handleAdd}
              className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all"
            >
              Add to Library
            </button>
          </div>
          <p className="mt-4 text-xs text-zinc-400 italic">Note: In this demo, we use external URLs for media management.</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {media.map((item) => (
          <div key={item.id} className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all">
            <div className="relative aspect-square overflow-hidden bg-zinc-100">
              <img 
                src={item.url} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button 
                  onClick={() => copyToClipboard(item.url)}
                  className="p-2 bg-white text-zinc-900 rounded-full hover:bg-emerald-500 hover:text-white transition-all"
                  title="Copy URL"
                >
                  <Copy size={18} />
                </button>
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-white text-zinc-900 rounded-full hover:bg-emerald-500 hover:text-white transition-all"
                  title="Open Original"
                >
                  <ExternalLink size={18} />
                </a>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-white text-zinc-900 rounded-full hover:bg-red-500 hover:text-white transition-all"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-medium truncate mb-1">{item.name}</p>
              <div className="flex justify-between items-center text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                <span>{item.size}</span>
                <span>{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {media.length === 0 && (
        <div className="py-20 text-center text-zinc-500">
          <ImageIcon size={64} className="mx-auto mb-4 opacity-10" />
          <p className="text-xl font-serif italic">Your media library is empty.</p>
        </div>
      )}
    </AdminLayout>
  );
}
