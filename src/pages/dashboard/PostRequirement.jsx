import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiArrowLeft, FiUploadCloud, FiCheckCircle, FiCalendar, FiMapPin, FiDollarSign, FiClock } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Card from '../../components/UI/Card';
import Badge from '../../components/UI/Badge';
import Modal from '../../components/UI/Modal';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';

const PostRequirement = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    roleNeeded: '',
    description: '',
    budget: '',
    date: '',
    location: '',
    duration: '',
    references: []
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading('Publishing requirement...');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Authentication required");

      const { error } = await supabase.from('jobs').insert([{
        creator_id: user.id,
        title: formData.title,
        role_needed: formData.roleNeeded,
        description: formData.description,
        budget: formData.budget,
        location: formData.location,
        date: formData.date || null,
        status: 'open'
      }]);

      if (error) throw error;

      toast.success('Requirement published successfully!', { id: toastId });
      setShowSuccess(true);
    } catch (error) {
      toast.error(error.message, { id: toastId });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, label: 'Core Info' },
    { id: 2, label: 'Details' },
    { id: 3, label: 'Logistics' }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-12 flex items-center justify-between">
        <div>
           <Badge variant="outline" className="mb-2">New Project</Badge>
           <h1 className="text-4xl font-display font-bold text-brand-dark">Post Requirement</h1>
        </div>
        <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-brand-dark/40 hover:text-brand-gold flex items-center gap-2">
          Cancel <FiArrowRight className="rotate-45" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-beige -translate-y-1/2 -z-10 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-brand-gold -translate-y-1/2 -z-10 rounded-full transition-all duration-500" 
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        />
        <div className="flex justify-between">
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${step >= s.id ? 'bg-brand-gold border-brand-gold text-brand-dark shadow-lg shadow-brand-gold/20' : 'bg-white border-brand-beige text-brand-dark/30'}`}>
                {step > s.id ? <FiCheckCircle /> : s.id}
              </div>
              <span className={`mt-3 text-[10px] uppercase tracking-widest font-bold ${step >= s.id ? 'text-brand-dark' : 'text-brand-dark/30'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <Card className="p-10 lg:p-16 relative overflow-hidden">
        {/* Subtle Gold Pulse background */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl animate-pulse" />

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header>
                  <h2 className="text-2xl font-display font-bold mb-2">Basic Project Info</h2>
                  <p className="text-brand-dark/40">Define the core identity of your new requirement.</p>
                </header>
                
                <Input 
                  label="Project Title" 
                  placeholder="e.g. High-Fashion YouTube Lookbook Edit"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
                
                <div className="space-y-2">
                  <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Role Needed</label>
                  <select 
                    className="w-full px-4 py-3 bg-brand-white border-2 border-brand-beige rounded-xl focus:border-brand-gold outline-none transition-all duration-300 text-brand-dark font-body appearance-none"
                    value={formData.roleNeeded}
                    onChange={(e) => setFormData({...formData, roleNeeded: e.target.value})}
                  >
                    <option value="">Select a role...</option>
                    <option value="video-editor">Video Editor</option>
                    <option value="photographer">Photographer</option>
                    <option value="makeup-artist">Makeup Artist</option>
                    <option value="writer">Content Writer</option>
                  </select>
                </div>

                <div className="pt-6">
                   <Button onClick={nextStep} variant="primary" className="h-14 w-full">Next: Project Details</Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header>
                  <h2 className="text-2xl font-display font-bold mb-2">Project Details</h2>
                  <p className="text-brand-dark/40">Describe your vision and upload inspiration.</p>
                </header>

                <div className="space-y-2">
                  <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Description</label>
                  <textarea 
                    className="w-full h-48 px-4 py-3 bg-brand-white border-2 border-brand-beige rounded-xl focus:border-brand-gold outline-none transition-all duration-300 text-brand-dark font-body"
                    placeholder="Provide a detailed brief including style, tone, and specific deliverables..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Upload References</label>
                    <div className="border-2 border-dashed border-brand-gold/20 rounded-2xl p-12 flex flex-col items-center justify-center bg-brand-beige/20 group hover:bg-brand-gold/5 hover:border-brand-gold/50 transition-all cursor-pointer">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm mb-4 group-hover:scale-110 transition-transform">
                        <FiUploadCloud size={24} />
                      </div>
                      <p className="text-brand-dark font-bold mb-1">Click to upload files</p>
                      <p className="text-xs text-brand-dark/40 font-medium">PNG, JPG, PDF or MP4 (Max 100MB)</p>
                    </div>
                </div>

                <div className="flex gap-4 pt-6">
                   <Button onClick={prevStep} variant="outline" className="h-14 flex-1">Back</Button>
                   <Button onClick={nextStep} variant="primary" className="h-14 flex-[2]">Next: Logistics</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header>
                  <h2 className="text-2xl font-display font-bold mb-2">Logistics & Budget</h2>
                  <p className="text-brand-dark/40">Finalize the timeline and financial scope.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Proposed Budget</label>
                      <div className="relative">
                        <FiDollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" />
                        <Input 
                          className="pl-12"
                          placeholder="e.g. 2500"
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Preferred Date</label>
                      <div className="relative">
                        <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" />
                        <Input 
                          type="date"
                          className="pl-12"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Location</label>
                      <div className="relative">
                        <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" />
                        <Input 
                          className="pl-12"
                          placeholder="e.g. Los Angeles, CA (or Remote)"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Expected Duration</label>
                      <div className="relative">
                        <FiClock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" />
                        <Input 
                          className="pl-12"
                          placeholder="e.g. 2 Weeks"
                          value={formData.duration}
                          onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        />
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 pt-6">
                   <Button onClick={prevStep} variant="outline" className="h-14 flex-1" disabled={loading}>Back</Button>
                   <Button type="submit" variant="primary" className="h-14 flex-[2] bg-brand-dark text-brand-gold hover:bg-brand-gold hover:text-brand-dark" disabled={loading}>
                     {loading ? 'Publishing...' : 'Confirm & Publish'}
                   </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Card>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => navigate('/dashboard')} title="Requirement Live!">
        <div className="text-center py-6">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-2 border-green-100">
               <FiCheckCircle size={48} />
            </div>
            <h3 className="text-2xl font-display font-bold text-brand-dark mb-4 italic underline decoration-brand-gold/30">Your vision is now public.</h3>
            <p className="text-brand-dark/60 mb-8 max-w-sm mx-auto">Our elite network of creative professionals has been notified. We'll alert you as soon as the first applications arrive.</p>
            <Button variant="primary" className="w-full h-14" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </Modal>
    </div>
  );
};

export default PostRequirement;
