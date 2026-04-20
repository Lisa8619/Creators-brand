import { FiInbox } from 'react-icons/fi';
import Button from './Button';

const EmptyState = ({ title, message, actionLabel, onAction, icon: Icon = FiInbox }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-brand-cream/20 rounded-[32px] border-2 border-dashed border-brand-gold/10">
      <div className="w-16 h-16 bg-brand-white rounded-2xl flex items-center justify-center text-brand-gold mb-6 shadow-sm">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-display font-bold text-brand-dark mb-2">{title}</h3>
      <p className="text-sm text-brand-dark/40 max-w-xs mb-8">{message}</p>
      {actionLabel && (
        <Button variant="outline" className="py-2.5 px-8 text-xs" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
