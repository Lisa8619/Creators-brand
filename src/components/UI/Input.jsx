const Input = ({ label, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">{label}</label>}
      <input
        className={`w-full px-4 py-3 bg-brand-white border-2 border-brand-beige rounded-xl focus:border-brand-gold outline-none transition-all duration-300 text-brand-dark font-body placeholder:text-brand-dark/30 ${error ? 'border-red-400' : ''}`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
    </div>
  );
};

export default Input;
