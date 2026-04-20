import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar';
import { FiBell, FiSearch, FiUser } from 'react-icons/fi';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-brand-cream">
      {/* Fixed Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-grow ml-64 flex flex-col">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-brand-gold/10 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center bg-brand-beige/30 px-4 py-2 rounded-xl border border-brand-gold/5 w-96">
            <FiSearch className="text-brand-dark/40 mr-2" />
            <input 
              type="text" 
              placeholder="Search requirements or professionals..." 
              className="bg-transparent outline-none text-sm w-full font-body"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-brand-dark/60 hover:text-brand-gold transition-colors">
              <FiBell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-gold rounded-full border-2 border-white" />
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-brand-gold/10">
              <div className="text-right">
                <p className="text-sm font-bold text-brand-dark">Julian Alexander</p>
                <p className="text-[10px] text-brand-gold font-bold uppercase tracking-widest">Premium Creator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-beige border border-brand-gold/20 flex items-center justify-center overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=12" alt="Profile" />
              </div>
            </div>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
