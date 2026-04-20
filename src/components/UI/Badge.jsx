const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: "bg-brand-gold text-brand-dark",
    secondary: "bg-brand-brown text-brand-white",
    outline: "border border-brand-gold text-brand-gold",
    cream: "bg-brand-beige text-brand-brown",
  };

  return (
    <span className={`px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
