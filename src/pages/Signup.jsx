import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiUser, FiArrowLeft, FiCheck } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';

const Signup = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = searchParams.get('role') || 'creator';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    professionalRole: ''
  });

  const professionalRoles = [
    'Photographer',
    'Video Editor',
    'Makeup Artist',
    'Hair Artist',
    'Content Writer'
  ];

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (role === 'professional' && !formData.professionalRole) {
      toast.error('Please select a specialization.');
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading('Creating your account...');

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: dbError } = await supabase.from('users').insert([
          {
            id: authData.user.id,
            full_name: formData.name,
            email: formData.email,
            role: role,
            profession_type: role === 'professional' ? formData.professionalRole : null,
          }
        ]);

        if (dbError) {
          console.error("DB Insert Error:", dbError);
          // Don't throw here immediately, the user is created in auth
          toast.error('Account created, but failed to save profile details.');
        } else {
          toast.success(`Welcome to the elite, ${formData.name}!`);
        }
      }

      toast.dismiss(loadingToast);
      
      if (role === 'professional') {
        navigate('/dashboard/professional');
      } else {
        navigate('/dashboard');
      }
      
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error(error.message || 'An error occurred during signup.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col lg:flex-row">
      {/* Left Decoration (Laptop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-dark relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15)_0,transparent_50%)]" />
        <div className="relative z-10 text-center max-w-md">
          <Link to="/" className="text-3xl font-display font-bold tracking-tighter text-white mb-12 inline-block">
            CREATOR<span className="text-brand-gold">BRAND</span>.
          </Link>
          <h2 className="text-5xl font-display font-bold text-white mb-6 italic leading-tight">
            Elevate Your <span className="text-brand-gold underline decoration-white/20 underline-offset-8 transition-all hover:decoration-brand-gold">Creative</span> Journey
          </h2>
          <p className="text-brand-beige/40 text-lg">Join the elite network connecting visionaries with production experts.</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-grow flex items-center justify-center p-6 sm:p-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <button 
            onClick={() => navigate('/auth/role-select')}
            className="flex items-center text-brand-dark/40 hover:text-brand-gold mb-8 transition-colors text-sm font-bold uppercase tracking-widest"
          >
            <FiArrowLeft className="mr-2" /> Back to roles
          </button>

          <header className="mb-10">
            <Badge className="mb-4">{role.toUpperCase()} SIGNUP</Badge>
            <h1 className="text-4xl font-display font-bold text-brand-dark mb-2">Create Account</h1>
            <p className="text-brand-dark/40">Enter your details to start your luxury experience.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input 
              label="Full Name" 
              placeholder="E.g. Julian Alexander"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <Input 
              label="Email Address" 
              type="email"
              placeholder="name@premium.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <Input 
              label="Password" 
              type="password"
              placeholder="••••••••"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />

            {role === 'professional' && (
              <div className="space-y-2">
                <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Your Specialization</label>
                <div className="grid grid-cols-1 gap-2">
                  {professionalRoles.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setFormData({...formData, professionalRole: r})}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-300 ${formData.professionalRole === r ? 'border-brand-gold bg-brand-gold/5 text-brand-dark' : 'border-brand-beige bg-white text-brand-dark/40 hover:border-brand-gold/50'}`}
                    >
                      <span className="font-medium">{r}</span>
                      {formData.professionalRole === r && <FiCheck className="text-brand-gold" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full h-14 mt-4" disabled={loading}>
              {loading ? 'Creating Account...' : 'Complete Onboarding'}
            </Button>
          </form>

          <footer className="mt-8 text-center">
            <p className="text-sm text-brand-dark/40">
              Already have an account? <Link to="/auth/login" className="text-brand-gold font-bold hover:underline">Log in</Link>
            </p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
