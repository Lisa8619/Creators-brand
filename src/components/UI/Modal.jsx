import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-[100]"
          />
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[101] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-brand-cream w-full max-w-lg rounded-3xl shadow-2xl p-8 pointer-events-auto relative overflow-hidden"
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-gold" />
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-display font-bold text-brand-dark">{title}</h3>
                <button onClick={onClose} className="p-2 hover:bg-brand-gold/10 rounded-full transition-colors text-brand-dark">
                  <FiX size={20} />
                </button>
              </div>
              
              <div className="text-brand-dark/80">
                {children}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
