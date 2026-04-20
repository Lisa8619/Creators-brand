import { motion } from 'framer-motion';

const Loader = ({ size = 'medium' }) => {
  const sizes = {
    small: 'w-6 h-6 border-2',
    medium: 'w-10 h-10 border-3',
    large: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex justify-center items-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`${sizes[size]} border-brand-gold/20 border-t-brand-gold rounded-full`}
      />
    </div>
  );
};

export default Loader;
