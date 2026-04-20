import { Link, Outlet } from 'react-router-dom';
import { FiMenu, FiX, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-display font-bold tracking-tighter text-brand-brown">
              CREATOR<span className="text-brand-gold">BRAND</span>.
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/design-system" className="text-sm font-bold text-brand-gold bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">Design System</Link>
            <Link to="/explore" className="text-sm font-medium hover:text-brand-gold transition-colors">Explore</Link>
            <Link to="/how-it-works" className="text-sm font-medium hover:text-brand-gold transition-colors">How it works</Link>
            <Link to="/pricing" className="text-sm font-medium hover:text-brand-gold transition-colors">Pricing</Link>
            <Link to="/auth/login" className="text-sm font-medium hover:text-brand-gold transition-colors">Login</Link>
            <Link to="/auth/role-select" className="btn-premium py-2 px-6">Join Now</Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-brown focus:outline-none">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-brand-cream border-t border-brand-gold/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/explore" className="block px-3 py-4 text-base font-medium border-b border-brand-gold/5" onClick={() => setIsOpen(false)}>Explore</Link>
              <Link to="/how-it-works" className="block px-3 py-4 text-base font-medium border-b border-brand-gold/5" onClick={() => setIsOpen(false)}>How it works</Link>
              <Link to="/pricing" className="block px-3 py-4 text-base font-medium border-b border-brand-gold/5" onClick={() => setIsOpen(false)}>Pricing</Link>
              <Link to="/auth/login" className="block px-3 py-4 text-base font-medium" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/auth/role-select" className="block w-full text-center btn-premium mt-4" onClick={() => setIsOpen(false)}>Join Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-brand-beige py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-display font-bold tracking-tighter text-white">
              CREATOR<span className="text-brand-gold">BRAND</span>.
            </span>
            <p className="mt-4 text-sm text-brand-beige/60 leading-relaxed">
              Elevating the creator economy through premium creative partnerships.
            </p>
            <div className="flex space-x-4 mt-6">
              <FiTwitter className="hover:text-brand-gold cursor-pointer transition-colors" />
              <FiInstagram className="hover:text-brand-gold cursor-pointer transition-colors" />
              <FiGithub className="hover:text-brand-gold cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-brand-beige/60">
              <li><Link to="/explore">Explore Creators</Link></li>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/pricing">Pricing Plans</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-brand-beige/60">
              <li><Link to="/blog">Our Blog</Link></li>
              <li><Link to="/guides">Creator Guides</Link></li>
              <li><Link to="/support">Support Center</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-brand-beige/60 mb-4">Get the latest creator insights.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-gold" />
              <button className="bg-brand-gold text-brand-brown px-4 py-2 rounded-r-lg text-sm font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-brand-beige/40">
          © 2026 Creator Brand. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
