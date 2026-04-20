import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiMapPin, FiBriefcase, FiInstagram, FiYoutube, FiCheckCircle, FiExternalLink, FiPlus } from 'react-icons/fi';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';
import Tabs from '../../components/UI/Tabs';
import Skeleton from '../../components/UI/Skeleton';
import EmptyState from '../../components/UI/EmptyState';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';

const ProfessionalDashboard = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [loading, setLoading] = useState(true);
  
  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  // Modal states
  const [isPortModalOpen, setIsPortModalOpen] = useState(false);
  const [portForm, setPortForm] = useState({ file: null, instagram_link: '', youtube_link: '' });
  const [uploading, setUploading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch Profile
      let { data: profileData, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .limit(1)
        .maybeSingle();

      if (!profileData && !profileError) {
        toast.loading('Creating missing profile...', { id: 'createProfile' });
        const newProfile = {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || 'New Professional',
          role: 'professional',
        };
        const { data: created, error: insertError } = await supabase
          .from('users')
          .insert([newProfile])
          .select()
          .limit(1)
          .maybeSingle();
        
        if (!insertError && created) {
           toast.success('Profile created successfully!', { id: 'createProfile' });
           profileData = created;
        } else {
           toast.dismiss('createProfile');
        }
      }

      if (profileData) setProfile(profileData);

      // Fetch Open Jobs (Feed)
      const { data: jobsData } = await supabase
        .from('jobs')
        .select('*, creator:creator_id(full_name)')
        .eq('status', 'open')
        .order('created_at', { ascending: false });
      if (jobsData) setJobs(jobsData);

      // Fetch Applications
      const { data: appsData } = await supabase
        .from('applications')
        .select('*, job:job_id(title, creator:creator_id(full_name))')
        .eq('professional_id', user.id)
        .order('created_at', { ascending: false });
      if (appsData) setApplications(appsData);

      // Fetch Portfolio
      const { data: portData } = await supabase
        .from('portfolio')
        .select('*')
        .eq('user_id', user.id);
      if (portData) setPortfolio(portData);

    } catch (error) {
      console.error(error);
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);



  const handleApply = async (jobId) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { error } = await supabase.from('applications').insert([{
        job_id: jobId,
        professional_id: user.id,
        status: 'applied'
      }]);

      if (error) {
        if (error.code === '23505') throw new Error('You have already applied for this job.');
        throw error;
      }

      toast.success('Application submitted!');
      fetchDashboardData(); 
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleAddPortfolio = async (e) => {
    e.preventDefault();
    setUploading(true);
    const toastId = toast.loading('Adding to portfolio...');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      let image_url = null;

      // If file exists, upload to 'portfolio' bucket
      if (portForm.file) {
        const fileExt = portForm.file.name.split('.').pop();
        const fileName = `${user.id}-${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('portfolios')
          .upload(fileName, portForm.file);

        if (uploadError) throw uploadError;
        
        // Get public URL
        const { data: { publicUrl } } = supabase.storage.from('portfolios').getPublicUrl(fileName);
        image_url = publicUrl;
      }

      // Insert into DB
      const { error: dbError } = await supabase.from('portfolio').insert([{
        user_id: user.id,
        image_url,
        instagram_link: portForm.instagram_link || null,
        youtube_link: portForm.youtube_link || null
      }]);

      if (dbError) throw dbError;

      toast.success('Portfolio updated!', { id: toastId });
      setIsPortModalOpen(false);
      setPortForm({ file: null, instagram_link: '', youtube_link: '' });
      fetchDashboardData();

    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  const tabs = [
    { id: 'feed', label: 'Jobs Feed' },
    { id: 'applications', label: 'My Applications' },
    { id: 'portfolio', label: 'Manage Portfolio' },
  ];

  if (loading) {
    return <div className="p-10"><Skeleton className="h-64 mb-8" /><Skeleton className="h-96" /></div>;
  }

  return (
    <div className="space-y-8">
      {/* 1. Header with Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-dark">Pro Dashboard</h1>
          <p className="text-brand-dark/40">Discover open requirements matching your skillset.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-6 py-3 rounded-2xl border border-brand-gold/10 text-center">
              <p className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1">Total Earnings</p>
              <p className="text-xl font-display font-bold text-brand-dark">$0</p>
           </div>
           <div className="bg-white px-6 py-3 rounded-2xl border border-brand-gold/10 text-center">
              <p className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1">Applications</p>
              <p className="text-xl font-display font-bold text-brand-dark">{applications.length}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 2. Side Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-8">
             <div className="relative mb-6">
                <div className="w-24 h-24 rounded-2xl bg-brand-beige mx-auto ring-4 ring-brand-cream flex items-center justify-center text-3xl text-brand-gold font-bold uppercase">
                   {profile.full_name?.[0] || 'P'}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center text-brand-dark border-4 border-white">
                   <FiCheckCircle size={14} />
                </div>
             </div>
             
             <div className="text-center mb-8">
                <h2 className="text-xl font-display font-bold text-brand-dark">{profile.full_name}</h2>
                <p className="text-xs font-bold text-brand-gold uppercase tracking-widest">{profile.profession_type}</p>
                <div className="flex items-center justify-center gap-1 mt-2 text-brand-gold">
                   {[1,2,3,4,5].map(i => <FiStar key={i} className="fill-current" size={12} />)}
                   <span className="text-brand-dark font-bold text-xs ml-1">5.0 (New)</span>
                </div>
             </div>

             <div className="space-y-4 pt-6 border-t border-brand-gold/10">
                <div className="flex justify-between text-sm">
                   <span className="text-brand-dark/40">Location</span>
                   <span className="font-bold text-brand-dark">{profile.city || 'Remote'}</span>
                </div>
             </div>

             <p className="mt-8 text-xs text-brand-dark/60 leading-relaxed italic">
                {profile.bio || '"Creative professional ready to deliver premium results."'}
             </p>
          </Card>
        </div>

        {/* 3. Main Content Area */}
        <div className="lg:col-span-3">
          <div className="mb-8">
             <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'feed' && (
              <motion.div 
                key="feed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {jobs.length === 0 ? (
                   <EmptyState title="No Jobs Available" message="There are currently no open jobs. Check back soon." />
                ) : (
                  jobs.map((job) => (
                    <Card key={job.id} className="p-6 transition-all hover:bg-white/80 group">
                       <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                          <div className="flex gap-6 items-center flex-grow">
                             <div className="w-16 h-16 rounded-2xl bg-brand-beige flex items-center justify-center overflow-hidden font-bold text-xl text-brand-gold">
                                {job.creator?.full_name?.[0] || 'C'}
                             </div>
                             <div>
                                <Badge variant="outline" className="text-[9px] mb-2">{job.creator?.full_name}</Badge>
                                <h4 className="text-xl font-bold text-brand-dark group-hover:text-brand-gold transition-colors">{job.title}</h4>
                                <div className="flex gap-4 mt-2 text-xs text-brand-dark/40">
                                   <span className="flex items-center gap-1"><FiBriefcase /> {job.role_needed}</span>
                                   <span className="flex items-center gap-1"><FiMapPin /> {job.location || 'Remote'}</span>
                                </div>
                             </div>
                          </div>
                          <div className="text-right flex flex-col items-center md:items-end gap-3 min-w-[120px]">
                             <p className="font-display font-bold text-brand-dark">{job.budget}</p>
                             <Button onClick={() => handleApply(job.id)} variant="primary" className="py-2.5 px-8 text-xs">Apply Now</Button>
                          </div>
                       </div>
                    </Card>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'applications' && (
              <motion.div 
                key="apps"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {applications.length === 0 ? (
                   <EmptyState title="No Applications" message="You haven't applied to any jobs yet." />
                ) : (
                  applications.map((app) => (
                    <div key={app.id} className="flex justify-between items-center bg-white border border-brand-gold/10 p-6 rounded-2xl group">
                       <div className="flex items-center gap-6">
                          <div className={`w-3 h-3 rounded-full ${app.status === 'accepted' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]' : app.status === 'applied' ? 'bg-brand-gold' : 'bg-brand-dark/20'}`} />
                          <div>
                             <h4 className="font-bold text-brand-dark">{app.job?.title}</h4>
                             <p className="text-xs text-brand-dark/40">{app.job?.creator?.full_name}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <Badge variant={app.status === 'accepted' ? 'primary' : 'cream'}>{app.status}</Badge>
                       </div>
                    </div>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'portfolio' && (
                <motion.div 
                  key="portfolio"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                >
                  {portfolio.length === 0 ? (
                    <div className="col-span-full">
                       <EmptyState title="Empty Portfolio" message="Add your best work here." />
                    </div>
                  ) : (
                    portfolio.map((item) => (
                      <div key={item.id} className="aspect-video bg-brand-beige rounded-2xl overflow-hidden relative group cursor-pointer border border-brand-gold/20">
                         {item.image_url ? (
                           <img src={item.image_url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Work" />
                         ) : (
                           <div className="w-full h-full flex flex-col items-center justify-center bg-white text-brand-dark/40 group-hover:text-brand-gold transition-colors">
                             {item.youtube_link && <FiYoutube size={32} className="mb-2 text-red-500/80" />}
                             {item.instagram_link && <FiInstagram size={32} className="mb-2 text-pink-500/80" />}
                             <span className="text-[10px] font-bold uppercase tracking-widest text-center px-4 truncate w-full">External Link</span>
                           </div>
                         )}
                         {(item.youtube_link || item.instagram_link) && (
                           <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <a href={item.youtube_link || item.instagram_link} target="_blank" rel="noreferrer">
                                <FiExternalLink className="text-white hover:text-brand-gold hover:scale-110 transition-all" size={24} />
                              </a>
                           </div>
                         )}
                      </div>
                    ))
                  )}
                  <div onClick={() => setIsPortModalOpen(true)} className="aspect-video border-2 border-dashed border-brand-gold/30 rounded-2xl flex flex-col items-center justify-center text-brand-gold hover:bg-brand-gold/5 cursor-pointer">
                     <FiPlus size={24} />
                     <span className="text-[10px] font-bold mt-2 uppercase tracking-widest">Add New Work</span>
                  </div>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal isOpen={isPortModalOpen} onClose={() => setIsPortModalOpen(false)} title="Add to Portfolio">
        <form onSubmit={handleAddPortfolio} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Upload Work Image</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setPortForm({...portForm, file: e.target.files[0]})}
              className="w-full px-4 py-3 bg-brand-white border-2 border-brand-beige rounded-xl focus:border-brand-gold outline-none text-brand-dark"
            />
          </div>
          
          <div className="flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-brand-beige"></div>
            <span className="text-xs font-bold text-brand-dark/40 uppercase tracking-widest">AND / OR ADD LINKS</span>
            <div className="flex-1 h-px bg-brand-beige"></div>
          </div>

          <Input 
            label="YouTube Video Link" 
            placeholder="https://youtube.com/watch?v=..."
            value={portForm.youtube_link}
            onChange={(e) => setPortForm({...portForm, youtube_link: e.target.value})}
          />
          <Input 
            label="Instagram Post Link" 
            placeholder="https://instagram.com/p/..."
            value={portForm.instagram_link}
            onChange={(e) => setPortForm({...portForm, instagram_link: e.target.value})}
          />

          <Button type="submit" variant="primary" className="w-full h-14" disabled={uploading}>
            {uploading ? 'Adding...' : 'Save to Portfolio'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default ProfessionalDashboard;
