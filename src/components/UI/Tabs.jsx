import { motion } from 'framer-motion';

const Tabs = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="flex space-x-1 bg-brand-beige/50 p-1 rounded-xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`relative px-6 py-2 text-sm font-display font-bold transition-colors duration-300 ${activeTab === tab.id ? 'text-brand-dark' : 'text-brand-dark/50 hover:text-brand-dark'}`}
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-brand-white rounded-lg shadow-sm"
              transition={{ type: "spring", duration: 0.5 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Tabs;
