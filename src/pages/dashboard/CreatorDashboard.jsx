import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiMapPin, FiUsers, FiClock, FiCheck, FiX, FiMoreVertical, FiArrowUpRight, FiTrash2, FiEdit } from 'react-icons/fi';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import EmptyState from '../../components/UI/EmptyState';
import Skeleton from '../../components/UI/Skeleton';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';

const CreatorDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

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
        toast.loading('Initializing creator dashboard...', { id: 'createProfile' });
        const newProfile = {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || 'New Creator',
          role: 'creator',
        };
        const { data: created, error: insertError } = await supabase
          .from('users')
          .insert([newProfile])
          .select()
          .limit(1)
          .maybeSingle();
        
        if (!insertError && created) {
           toast.success('Creator profile ready!', { id: 'createProfile' });
           profileData = created;
        } else {
           toast.dismiss('createProfile');
        }
      }

      if (profileData) setProfile(profileData);

      // Fetch Jobs
      const { data: jobsData } = await supabase
        .from('jobs')
        .select('*')
        .eq('creator_id', user.id)
        .order('created_at', { ascending: false });

      if (jobsData) setJobs(jobsData);

      // Fetch Applicants (Mocking for now, could join applications + users)
      // Example full implementation for applicants would query the applications table
      // filtering by job_id IN (creator's jobs). We will use a mixed approach.
      const { data: appsData } = await supabase
        .from('applications')
        .select('*, professional:professional_id(full_name, city, profession_type)')
        .in('job_id', jobsData?.map(j => j.id) || []);

      if (appsData) {
        setApplicants(appsData);
      }

    } catch (error) {
      console.error(error);
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job requirement?")) return;
    
    try {
      const { error } = await supabase.from('jobs').delete().eq('id', jobId);
      if (error) throw error;
      setJobs(jobs.filter(j => j.id !== jobId));
      toast.success("Job deleted.");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const stats = [
    { label: 'Active Jobs', value: jobs.length, icon: FiPlus, color: 'text-blue-500' },
    { label: 'Applications', value: applicants.length, icon: FiUsers, color: 'text-brand-gold' },
    { label: 'Completed', value: jobs.filter(j => j.status === 'completed').length, icon: FiCheck, color: 'text-green-500' },
  ];

  if (loading) {
    return <div className="p-10"><Skeleton className="h-64 mb-8" /><Skeleton className="h-48" /></div>;
  }

  return (
    <div className="space-y-8">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-dark">Dashboard Overview</h1>
          <p className="text-brand-dark/40">Manage your creative requirements and teams.</p>
        </div>
        <Button onClick={() => navigate('/dashboard/post-requirement')} variant="primary" className="h-12 shadow-xl shadow-brand-gold/10">
          <FiPlus className="mr-2" /> Post New Requirement
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 2. Profile Card */}
        <div className="lg:col-span-1">
          <Card className="p-0 overflow-hidden h-full flex flex-col">
            <div className="h-24 bg-brand-dark relative">
               <div className="absolute -bottom-10 left-8">
                  <div className="w-20 h-20 rounded-2xl bg-brand-cream border-4 border-white overflow-hidden flex items-center justify-center font-bold text-2xl text-brand-gold">
                    {profile.full_name?.[0] || 'C'}
                  </div>
               </div>
            </div>
            <div className="pt-14 px-8 pb-8 flex-grow">
               <h2 className="text-2xl font-display font-bold text-brand-dark">{profile.full_name || 'Creator'}</h2>
               <p className="text-brand-gold font-bold text-xs uppercase tracking-widest mb-6">{profile.bio || 'Add a bio in settings'}</p>
               
               <div className="space-y-4">
                 <div className="flex items-center gap-3 text-sm text-brand-dark/60">
                   <FiMapPin className="text-brand-gold" />
                   <span>{profile.city || 'No Location Set'}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm text-brand-dark/60">
                   <FiUsers className="text-brand-gold" />
                   <span>New Member</span>
                 </div>
               </div>
               
               <div className="mt-8 pt-8 border-t border-brand-gold/10">
                  <button onClick={() => navigate('/dashboard/settings')} className="text-sm font-bold text-brand-dark hover:text-brand-gold transition-colors flex items-center gap-2">
                    Edit Profile <FiArrowUpRight />
                  </button>
               </div>
            </div>
          </Card>
        </div>

        {/* 3. Stats Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="flex flex-col justify-center items-center text-center p-8 bg-white group hover:bg-brand-dark transition-all duration-500">
               <div className={`w-12 h-12 rounded-xl bg-brand-beige flex items-center justify-center mb-4 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors`}>
                  <stat.icon size={24} className={stat.color} />
               </div>
               <p className="text-3xl font-display font-bold text-brand-dark group-hover:text-white mb-1">{stat.value}</p>
               <p className="text-xs font-bold uppercase tracking-widest text-brand-dark/40 group-hover:text-brand-gold">{stat.label}</p>
            </Card>
          ))}
          
          {/* Active Requirements List */}
          <div className="col-span-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-brand-dark">Active Requirements</h3>
            </div>
            
            <div className="space-y-4">
              {jobs.length === 0 ? (
                 <EmptyState 
                    title="No active requirements" 
                    message="You haven't posted any jobs yet. Start hiring top talent now."
                 />
              ) : (
                jobs.map((req) => (
                  <div key={req.id} className="bg-white border border-brand-gold/5 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center group hover:shadow-lg transition-all">
                     <div className="flex gap-6 items-center">
                        <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center text-brand-gold font-bold">
                          {applicants.filter(a => a.job_id === req.id).length}
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-dark group-hover:text-brand-gold transition-colors">{req.title}</h4>
                          <div className="flex gap-4 mt-1">
                             <span className="text-xs text-brand-dark/40 font-medium">{req.role_needed}</span>
                             <span className="text-xs text-brand-gold font-bold tracking-wider">{req.budget}</span>
                          </div>
                        </div>
                     </div>
                     <div className="flex gap-3 mt-4 md:mt-0 items-center">
                        <Badge variant="cream">{req.status}</Badge>
                        <button className="p-2 text-brand-dark/20 hover:text-brand-dark"><FiEdit /></button>
                        <button onClick={() => handleDeleteJob(req.id)} className="p-2 text-red-300 hover:text-red-500"><FiTrash2 /></button>
                     </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Applicants List & Past Collaborations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-display font-bold text-brand-dark">Latest Applicants</h2>
            <Badge className="px-4 py-1.5">{applicants.length}</Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applicants.length === 0 ? (
               <div className="col-span-full">
                 <EmptyState 
                    title="No applicants yet" 
                    message="Once professionals apply to your requirements, they will appear here."
                 />
               </div>
            ) : (
              applicants.map((app) => (
                <Card key={app.id} className="p-8">
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl border-2 border-brand-beige flex items-center justify-center font-bold text-lg text-brand-gold uppercase">
                        {app.professional?.full_name?.[0] || 'P'}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-brand-dark">{app.professional?.full_name || 'Professional'}</h4>
                        <p className="text-xs text-brand-gold font-bold uppercase tracking-widest">{app.professional?.profession_type || 'Creative'}</p>
                      </div>
                   </div>
                   
                   <div className="flex gap-3 mt-auto">
                      <Button variant="primary" className="flex-grow py-2.5 text-xs" onClick={() => toast.success(`Accepted! Check messages.`)}>Accept</Button>
                      <Button variant="outline" className="flex-grow py-2.5 text-xs text-red-500 border-red-100 hover:bg-red-50 hover:border-red-500">Decline</Button>
                   </div>
                </Card>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
           <h2 className="text-2xl font-display font-bold text-brand-dark mb-8">Past Collaborations</h2>
           <EmptyState 
              title="No Past History" 
              message="Your completed projects will appear here after your first premium hire."
              actionLabel="Find Talent"
              onAction={() => navigate('/dashboard/professional')}
           />
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
