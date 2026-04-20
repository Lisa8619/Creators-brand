import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -8, shadow: "0 20px 25px -5px rgba(212, 175, 55, 0.1)" } : {}}
      className={`bg-brand-white border border-brand-gold/10 rounded-2xl p-6 shadow-sm transition-all duration-500 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
