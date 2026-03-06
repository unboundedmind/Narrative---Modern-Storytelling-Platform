import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Settings as SettingsType } from '../types';
import { Save, Palette, Type, Layout } from 'lucide-react';
import AdminLayout from './AdminLayout';

export default function AdminSettings() {
  const [settings, setSettings] = useState<SettingsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.settings.get().then(data => {
      setSettings(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    if (settings) {
      await api.settings.update(settings);
      alert('Settings saved successfully!');
    }
  };

  if (loading) return <div className="p-8">Loading settings...</div>;

  return (
    <AdminLayout 
      title="Site Settings" 
      subtitle="Customize your platform's appearance and behavior."
      actions={
        <button 
          onClick={handleSave}
          className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center hover:bg-emerald-700 transition-all"
        >
          <Save size={20} className="mr-2" /> Save Changes
        </button>
      }
    >
      <div className="grid md:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold flex items-center"><Layout className="mr-2" size={20} /> General</h3>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Site Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl"
              value={settings?.site_name}
              onChange={(e) => setSettings({...settings!, site_name: e.target.value})}
            />
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold flex items-center"><Palette className="mr-2" size={20} /> Appearance</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Primary Color</label>
              <input 
                type="color" 
                className="w-full h-12 p-1 bg-zinc-50 border border-zinc-100 rounded-xl cursor-pointer"
                value={settings?.primary_color}
                onChange={(e) => setSettings({...settings!, primary_color: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Accent Color</label>
              <input 
                type="color" 
                className="w-full h-12 p-1 bg-zinc-50 border border-zinc-100 rounded-xl cursor-pointer"
                value={settings?.accent_color}
                onChange={(e) => setSettings({...settings!, accent_color: e.target.value})}
              />
            </div>
          </div>
        </div>

        {/* Typography Settings */}
        <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold flex items-center"><Type className="mr-2" size={20} /> Typography</h3>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Heading Font</label>
            <select 
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl"
              value={settings?.heading_font}
              onChange={(e) => setSettings({...settings!, heading_font: e.target.value})}
            >
              <option value="Inter">Inter</option>
              <option value="Playfair Display">Playfair Display</option>
              <option value="Georgia">Georgia</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Body Font</label>
            <select 
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl"
              value={settings?.body_font}
              onChange={(e) => setSettings({...settings!, body_font: e.target.value})}
            >
              <option value="Inter">Inter</option>
              <option value="Roboto">Roboto</option>
              <option value="System">System Default</option>
            </select>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
