import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Settings, Eye, MessageSquare, Image as ImageIcon, LogOut } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function AdminLayout({ children, title, subtitle, actions }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: <FileText size={20} />, label: 'Stories', path: '/admin/posts' },
    { icon: <MessageSquare size={20} />, label: 'Comments', path: '/admin/comments' },
    { icon: <ImageIcon size={20} />, label: 'Media Library', path: '/admin/media' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-zinc-200 p-6 flex flex-col fixed h-screen">
        <div className="text-2xl font-serif font-bold text-emerald-600 mb-10">Narrative.</div>
        <nav className="space-y-2 flex-grow">
          {menuItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${
                location.pathname === item.path 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              {item.icon} <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="pt-6 border-t border-zinc-100 space-y-2">
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center space-x-3 p-3 text-zinc-400 hover:text-zinc-900 transition-colors"
          >
            <Eye size={20} /> <span>View Site</span>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 p-3 text-zinc-400 hover:text-red-600 transition-colors"
          >
            <LogOut size={20} /> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            {subtitle && <p className="text-zinc-500">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-4">{actions}</div>}
        </header>

        {children}
      </main>
    </div>
  );
}
