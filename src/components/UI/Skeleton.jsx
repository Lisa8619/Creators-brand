const Skeleton = ({ className = '', variant = 'rectangular' }) => {
  const baseStyles = "bg-brand-gold/5 animate-pulse";
  const variants = {
    rectangular: "rounded-xl",
    circular: "rounded-full",
    text: "rounded-md h-4 w-full",
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} />
  );
};

export default Skeleton;
