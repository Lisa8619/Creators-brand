import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Card from '../../components/UI/Card';
import Skeleton from '../../components/UI/Skeleton';

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    full_name: '',
    city: '',
    bio: '',
    profession_type: ''
  });

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('No user logged in');

      let { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .limit(1)
        .maybeSingle();

      if (!data && !error) {
        toast.loading('Creating profile...', { id: 'createProfile' });
        const newProfile = {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || 'New User',
          role: user.user_metadata?.role || 'creator',
        };
        const { data: created, error: insertError } = await supabase
          .from('users')
          .insert([newProfile])
          .select()
          .limit(1)
          .maybeSingle();
        
        if (insertError) {
          toast.error('Failed to create missing profile.', { id: 'createProfile' });
        } else {
          toast.success('Profile created!', { id: 'createProfile' });
          data = created;
        }
      } else if (error) {
        throw error;
      }

      if (data) {
        setProfile({
          full_name: data.full_name || '',
          city: data.city || '',
          bio: data.bio || '',
          profession_type: data.profession_type || '',
          role: data.role
        });
      }
    } catch (error) {
      toast.error('Error fetching profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);


  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const toastId = toast.loading('Saving profile...');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('users')
        .update({
          full_name: profile.full_name,
          city: profile.city,
          bio: profile.bio,
          profession_type: profile.profession_type,
        })
        .eq('id', user.id);

      if (error) throw error;
      toast.success('Profile updated successfully!', { id: toastId });
    } catch (error) {
      toast.error('Error saving profile: ' + error.message, { id: toastId });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card className="p-8 max-w-2xl">
        <Skeleton className="w-1/3 h-8 mb-6" />
        <Skeleton variant="text" className="mb-4" />
        <Skeleton variant="text" className="mb-4" />
        <Skeleton className="w-full h-32 mb-4" />
      </Card>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-dark">Your Profile</h1>
        <p className="text-brand-dark/40">Manage your luxury identity and public details.</p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSave} className="space-y-6">
          <Input 
            label="Full Name" 
            value={profile.full_name} 
            onChange={(e) => setProfile({...profile, full_name: e.target.value})} 
          />
          <Input 
            label="City / Location" 
            placeholder="e.g. New York, USA"
            value={profile.city} 
            onChange={(e) => setProfile({...profile, city: e.target.value})} 
          />
          
          {profile.role === 'professional' && (
            <Input 
              label="Profession Specialization" 
              value={profile.profession_type} 
              onChange={(e) => setProfile({...profile, profession_type: e.target.value})} 
            />
          )}

          <div className="space-y-2">
            <label className="text-sm font-display font-bold text-brand-dark/70 uppercase tracking-wider ml-1">Bio</label>
            <textarea 
              className="w-full h-32 px-4 py-3 bg-brand-white border-2 border-brand-beige rounded-xl focus:border-brand-gold outline-none transition-all duration-300 text-brand-dark font-body"
              placeholder="Tell the community about your expertise and style..."
              value={profile.bio}
              onChange={(e) => setProfile({...profile, bio: e.target.value})}
            />
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile Details'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default Profile;
