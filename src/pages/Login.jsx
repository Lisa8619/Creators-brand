import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Badge from '../components/UI/Badge';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const loadingToast = toast.loading('Authenticating...');

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      // Fetch user role
      if (authData.user) {
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('full_name, role')
          .eq('id', authData.user.id)
          .limit(1)
          .maybeSingle();

        if (profileError || !profile) {
          console.error("Profile fetch error or missing:", profileError);
          toast.dismiss(loadingToast);
          toast.success('Successfully logged in!');
          navigate('/dashboard'); // default fallback returning to default dashboard where it will auto-create
          return;
        }

        toast.dismiss(loadingToast);
        toast.success(`Welcome back, ${profile.full_name || 'Creator'}!`);

        if (profile.role === 'professional') {
          navigate('/dashboard/professional');
        } else {
          navigate('/dashboard');
        }
      }

    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error(error.message || 'Invalid login credentials.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream lg:bg-white flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-brand-cream lg:bg-transparent p-8 lg:p-0 rounded-3xl"
      >
        <div className="text-center mb-10">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-brand-dark mb-8 inline-block">
            CREATOR<span className="text-brand-gold">BRAND</span>.
          </Link>
          <h1 className="text-4xl font-display font-bold text-brand-dark mb-2">Welcome Back</h1>
          <p className="text-brand-dark/40">Access your premium creative dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Email Address" 
            type="email"
            placeholder="name@premium.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <div className="relative">
            <Input 
              label="Password" 
              type="password"
              placeholder="••••••••"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <button type="button" className="absolute right-0 top-0 text-xs font-bold text-brand-gold uppercase tracking-widest hover:underline">Forgot?</button>
          </div>

          <Button type="submit" variant="primary" className="w-full h-14 shadow-xl shadow-brand-gold/10 group" disabled={loading}>
            {loading ? 'Authenticating...' : (
              <>Secure Log In <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" /></>
            )}
          </Button>
        </form>

        <div className="mt-12 pt-8 border-t border-brand-gold/10 text-center">
            <p className="text-sm text-brand-dark/40">
              Don't have an account? <Link to="/auth/role-select" className="text-brand-gold font-bold hover:underline">Join Now</Link>
            </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
