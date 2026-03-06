import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="text-3xl font-serif font-bold text-emerald-500 mb-6 block">Narrative.</Link>
            <p className="text-zinc-400 text-lg max-w-md leading-relaxed">
              A modern storytelling platform dedicated to the art of the written word. We believe in stories that challenge, inspire, and connect us all.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-zinc-500 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-zinc-300 hover:text-emerald-500 transition-colors">Home</Link></li>
              <li><Link to="/stories" className="text-zinc-300 hover:text-emerald-500 transition-colors">Stories</Link></li>
              <li><Link to="/about" className="text-zinc-300 hover:text-emerald-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-zinc-300 hover:text-emerald-500 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-zinc-500 mb-6">Social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-300 hover:text-emerald-500 transition-colors">Twitter</a></li>
              <li><a href="#" className="text-zinc-300 hover:text-emerald-500 transition-colors">Instagram</a></li>
              <li><a href="#" className="text-zinc-300 hover:text-emerald-500 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-zinc-300 hover:text-emerald-500 transition-colors">Medium</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Narrative. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
