import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiHome, FiGrid, FiUsers, FiSettings, FiBriefcase, FiLogOut, FiMessageSquare } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth/login');
  };
  
  const menuItems = [
    { icon: FiHome, label: 'Dashboard', path: '/dashboard' },
    { icon: FiMessageSquare, label: 'Messages', path: '/dashboard/chat' },
    { icon: FiGrid, label: 'Marketplace', path: '/dashboard/professional' },
    { icon: FiUsers, label: 'Connections', path: '/dashboard/connections' },
    { icon: FiBriefcase, label: 'My Projects', path: '/dashboard/projects' },
    { icon: FiSettings, label: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 h-screen bg-brand-dark flex flex-col p-6 fixed left-0 top-0">
      <div className="mb-12 px-2">
        <Link to="/" className="text-xl font-display font-bold tracking-tighter text-white">
          CREATOR<span className="text-brand-gold">BRAND</span>.
        </Link>
      </div>
      
      <nav className="flex-grow space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive ? 'bg-brand-gold text-brand-dark font-bold' : 'text-brand-beige/60 hover:text-brand-gold hover:bg-white/5'}`}
            >
              <item.icon className={isActive ? 'text-brand-dark' : 'text-brand-gold'} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto border-t border-white/10 pt-6">
        <button onClick={handleLogout} className="flex items-center space-x-3 px-4 py-3 rounded-xl text-brand-beige/60 hover:text-red-400 hover:bg-red-400/5 transition-all duration-300 w-full group">
          <FiLogOut />
          <span className="text-sm font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
