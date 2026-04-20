import { motion } from 'framer-motion';
import { FiUser, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';

const RoleSelect = () => {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    navigate(`/auth/signup?role=${role}`);
  };

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4">Get Started</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-brand-dark mb-4 italic">Choose Your Path</h1>
            <p className="text-brand-dark/60">How do you intend to use the Creator Brand platform?</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Creator Role */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card 
              className="p-10 cursor-pointer group hover:bg-brand-dark transition-colors duration-500 h-full flex flex-col"
              onClick={() => handleSelect('creator')}
            >
              <div className="w-16 h-16 bg-brand-beige border border-brand-gold/20 rounded-2xl flex items-center justify-center text-brand-gold mb-8 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                <FiUser size={32} />
              </div>
              <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-white transition-colors">I am a Creator</h2>
              <p className="text-brand-dark/60 mb-8 group-hover:text-brand-beige/40 transition-colors flex-grow">
                Hire world-class editors, photographers, and writers to scale your brand and content production.
              </p>
              <div className="flex items-center text-brand-gold font-bold group-hover:translate-x-2 transition-transform">
                Join as Creator <FiArrowRight className="ml-2" />
              </div>
            </Card>
          </motion.div>

          {/* Professional Role */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card 
              className="p-10 cursor-pointer group hover:bg-brand-gold transition-colors duration-500 h-full flex flex-col"
              onClick={() => handleSelect('professional')}
            >
              <div className="w-16 h-16 bg-brand-dark border border-brand-gold/20 rounded-2xl flex items-center justify-center text-brand-gold mb-8 group-hover:bg-brand-dark group-hover:text-brand-gold transition-colors">
                <FiBriefcase size={32} />
              </div>
              <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-brand-dark transition-colors">I am a Professional</h2>
              <p className="text-brand-dark/60 mb-8 group-hover:text-brand-dark/60 transition-colors flex-grow">
                Work with top-tier creators and build your portfolio with high-impact creative projects.
              </p>
              <div className="flex items-center text-brand-dark font-bold group-hover:translate-x-2 transition-transform">
                Join as Professional <FiArrowRight className="ml-2" />
              </div>
            </Card>
          </motion.div>
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-sm text-brand-dark/40">Already have an account? <button onClick={() => navigate('/auth/login')} className="text-brand-gold font-bold hover:underline">Log in</button></p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
