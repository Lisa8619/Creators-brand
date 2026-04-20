import { useState } from 'react';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Card from '../components/UI/Card';
import Modal from '../components/UI/Modal';
import Loader from '../components/UI/Loader';
import Badge from '../components/UI/Badge';
import Tabs from '../components/UI/Tabs';
import { FiPlus, FiArrowRight, FiSearch } from 'react-icons/fi';

const DesignSystem = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('one');

  const tabs = [
    { id: 'one', label: 'Basics' },
    { id: 'two', label: 'Advanced' },
    { id: 'three', label: 'Theming' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <header className="mb-20">
        <Badge className="mb-4">Development</Badge>
        <h1 className="text-6xl font-display font-bold mb-4 italic">Design System</h1>
        <p className="text-xl text-brand-dark/60">A collection of premium components for the Creator Brand platform.</p>
      </header>

      <div className="space-y-32">
        {/* Buttons */}
        <section>
          <h2 className="text-3xl mb-8 flex items-center gap-4">
            <span className="w-10 h-1px bg-brand-gold"></span> Buttons
          </h2>
          <div className="flex flex-wrap gap-4 items-center">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="primary" className="rounded-lg">Custom Shape</Button>
            <Button variant="primary"><FiPlus /> With Icon</Button>
          </div>
        </section>

        {/* Inputs */}
        <section>
          <h2 className="text-3xl mb-8 flex items-center gap-4">
            <span className="w-10 h-1px bg-brand-gold"></span> Inputs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Input label="First Name" placeholder="John Doe" />
            <Input label="Email Address" type="email" placeholder="john@example.com" />
            <Input label="Password" type="password" placeholder="••••••••" error="Password is too weak" />
            <div className="relative">
              <Input label="Search" placeholder="Find creators..." className="pl-10" />
              <FiSearch className="absolute left-3 top-[42px] text-brand-dark/40" />
            </div>
          </div>
        </section>

        {/* Cards & Badges */}
        <section>
          <h2 className="text-3xl mb-8 flex items-center gap-4">
            <span className="w-10 h-1px bg-brand-gold"></span> Cards & Badges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <div className="flex justify-between items-start mb-6">
                <Badge>Verified</Badge>
                <span className="text-brand-gold font-bold">$120/hr</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Content Strategy</h3>
              <p className="text-brand-dark/60 text-sm mb-6">Expert roadmap for scaling your YouTube presence through data-driven storytelling.</p>
              <Button variant="outline" className="w-full py-2 text-sm">View Details</Button>
            </Card>
            
            <Card className="bg-brand-brown text-brand-white border-none">
              <Badge variant="cream" className="mb-6">Featured</Badge>
              <h3 className="text-2xl font-bold mb-2">Editor Elite</h3>
              <p className="text-brand-white/60 text-sm mb-6">High-end video production for luxury brands and top-tier creators.</p>
              <Button variant="primary" className="w-full py-2 text-sm">Hire Now</Button>
            </Card>

            <Card className="flex flex-col items-center text-center justify-center border-dashed border-2 border-brand-gold/30 bg-transparent">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-4">
                <FiPlus size={24} />
              </div>
              <h3 className="text-xl font-bold mb-1">Create New</h3>
              <p className="text-brand-dark/40 text-xs">Start a fresh project</p>
            </Card>
          </div>
        </section>

        {/* Interactive */}
        <section>
          <h2 className="text-3xl mb-8 flex items-center gap-4">
            <span className="w-10 h-1px bg-brand-gold"></span> Interactive Components
          </h2>
          <div className="flex flex-col gap-12">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Tabs</h4>
              <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
              <div className="mt-8 p-6 bg-brand-white rounded-2xl border border-brand-gold/10 h-32 flex items-center justify-center font-display text-2xl animate-pulse">
                Content for Tab: {activeTab.toUpperCase()}
              </div>
            </div>

            <div className="flex gap-8 items-center">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Modal</h4>
                <Button onClick={() => setIsModalOpen(true)}>Open Premium Modal</Button>
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Luxury Partnership">
                  <p className="mb-6">We'd love to connect you with our elite network of creative professionals. Our team will review your requirements and reach out within 24 hours.</p>
                  <Button variant="primary" className="w-full" onClick={() => setIsModalOpen(false)}>Confirm Interest</Button>
                </Modal>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Loaders</h4>
                <div className="flex gap-6 items-center">
                  <Loader size="small" />
                  <Loader size="medium" />
                  <Loader size="large" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DesignSystem;
