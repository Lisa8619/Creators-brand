import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-3 font-display font-semibold rounded-full transition-all duration-300 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-brand-dark text-brand-gold shadow-lg hover:bg-brand-gold hover:text-brand-dark hover:shadow-brand-gold/20",
    secondary: "bg-brand-brown text-brand-white hover:bg-brand-brown/90 shadow-md",
    outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark",
    ghost: "text-brand-brown hover:bg-brand-gold/10",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
