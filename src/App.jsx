import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Home from './pages/Home';
import DesignSystem from './pages/DesignSystem';
import RoleSelect from './pages/RoleSelect';
import Signup from './pages/Signup';
import Login from './pages/Login';
import DashboardLayout from './components/layout/DashboardLayout';
import CreatorDashboard from './pages/dashboard/CreatorDashboard';
import ProfessionalDashboard from './pages/dashboard/ProfessionalDashboard';
import PostRequirement from './pages/dashboard/PostRequirement';
import Chat from './pages/dashboard/Chat';
import Profile from './pages/dashboard/Profile';
import ProtectedRoute from './components/Auth/ProtectedRoute';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<PageTransition><Home /></PageTransition>} />
          <Route path="design-system" element={<PageTransition><DesignSystem /></PageTransition>} />
          <Route path="explore" element={<div className="p-20 text-center text-brand-dark font-display text-4xl italic">Explore Page Coming Soon</div>} />
          <Route path="how-it-works" element={<div className="p-20 text-center text-brand-dark font-display text-4xl italic">How it Works Page Coming Soon</div>} />
          <Route path="pricing" element={<div className="p-20 text-center text-brand-dark font-display text-4xl italic">Pricing Page Coming Soon</div>} />
        </Route>
        
        {/* Auth Flow */}
        <Route path="/auth/role-select" element={<PageTransition><RoleSelect /></PageTransition>} />
        <Route path="/auth/signup" element={<PageTransition><Signup /></PageTransition>} />
        <Route path="/auth/login" element={<PageTransition><Login /></PageTransition>} />

        {/* Dashboard Flow */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<PageTransition><CreatorDashboard /></PageTransition>} />
          <Route path="chat" element={<PageTransition><Chat /></PageTransition>} />
          <Route path="professional" element={<PageTransition><ProfessionalDashboard /></PageTransition>} />
          <Route path="post-requirement" element={<PageTransition><PostRequirement /></PageTransition>} />
          <Route path="settings" element={<PageTransition><Profile /></PageTransition>} />
          <Route path="projects" element={<div className="p-10">Projects Coming Soon</div>} />
          <Route path="connections" element={<div className="p-10">Connections Coming Soon</div>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#2C1810',
            color: '#D4AF37',
            borderRadius: '16px',
            fontFamily: 'Outfit, sans-serif',
            border: '1px solid rgba(212, 175, 55, 0.2)',
          },
        }}
      />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
