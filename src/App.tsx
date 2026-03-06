import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import StoriesList from './pages/StoriesList';
import StoryDetail from './pages/StoryDetail';
import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/Dashboard';
import PostEditor from './admin/PostEditor';
import AdminSettings from './admin/AdminSettings';
import AdminComments from './admin/AdminComments';
import AdminMedia from './admin/AdminMedia';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/stories" element={<StoriesList />} />
            <Route path="/story/:slug" element={<StoryDetail />} />
            <Route path="/about" element={<div className="pt-32 px-6 max-w-4xl mx-auto min-h-screen"><h1 className="text-5xl font-serif font-bold mb-8 dark:text-zinc-100">About Narrative</h1><p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">Narrative is a platform dedicated to the art of storytelling. We believe that every voice has a story worth telling, and every story has the power to change the world.</p></div>} />
            <Route path="/contact" element={<div className="pt-32 px-6 max-w-4xl mx-auto min-h-screen"><h1 className="text-5xl font-serif font-bold mb-8 dark:text-zinc-100">Contact Us</h1><p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">Have a story to share or a question for our team? Reach out to us at hello@narrative.blog</p></div>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/posts" element={<Dashboard />} />
            <Route path="/admin/posts/new" element={<PostEditor />} />
            <Route path="/admin/posts/edit/:id" element={<PostEditor />} />
            <Route path="/admin/comments" element={<AdminComments />} />
            <Route path="/admin/media" element={<AdminMedia />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
