import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiPlay, FiStar, FiChevronDown, FiZap, FiShield, FiHeart, FiUsers, FiSearch, FiSettings } from 'react-icons/fi';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center"
          >
            <motion.div variants={itemVariants}>
              <Badge variant="outline" className="mb-6 px-6 py-2 border-brand-gold/30">
                The New Standard for Creator Operations
              </Badge>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl font-display font-bold text-brand-dark leading-[1.1] mb-8 tracking-tighter">
              Hire Top Creative <br /> 
              <span className="text-brand-gold italic">Professionals</span> for Your <br />
              Next Project
            </motion.h1>
            
            <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-lg md:text-xl text-brand-dark/70 mb-12 leading-relaxed">
              Connect with vetted editors, strategists, and designers who understand the creator economy. Build your dream team in minutes.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button onClick={() => navigate('/auth/role-select')} variant="primary" className="h-16 px-10 text-lg group shadow-2xl shadow-brand-gold/20">
                Get Started <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="h-16 px-10 text-lg border-brand-dark/10 text-brand-dark hover:bg-brand-dark/5">
                Explore Talent
              </Button>
            </motion.div>

            {/* Social Proof Mini */}
            <motion.div variants={itemVariants} className="mt-16 flex flex-col items-center">
              <p className="text-sm font-bold text-brand-dark/40 uppercase tracking-widest mb-6">Trusted By 5,000+ Top Creators</p>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-brand-cream bg-brand-beige flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-brand-cream bg-brand-gold text-brand-dark flex items-center justify-center font-bold text-xs">
                  +2k
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0,transparent_70%)] -z-10" />
      </section>

      {/* 2. Trusted By Section (Logos) */}
      <section className="py-12 border-y border-brand-gold/10 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
            <span className="text-2xl font-display font-black italic">YOUTUBE</span>
            <span className="text-2xl font-display font-black italic">TIKTOK</span>
            <span className="text-2xl font-display font-black italic">TWITCH</span>
            <span className="text-2xl font-display font-black italic">INSTAGRAM</span>
            <span className="text-2xl font-display font-black italic">SUBSTACK</span>
          </div>
        </div>
      </section>

      {/* 3. Creator Categories */}
      <section className="py-24 lg:py-32 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 italic">Specialized for Your Needs</h2>
            <p className="text-brand-dark/60 max-w-2xl mx-auto">From high-frequency content to premium brand storytelling, we have the right talent for every niche.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Video Editors', icon: FiPlay },
              { label: 'Growth Strategists', icon: FiZap },
              { label: 'Script Writers', icon: FiArrowRight },
              { label: 'Thumbnail Designers', icon: FiStar },
              { label: 'Social Managers', icon: FiUsers },
              { label: 'Brand Partnerships', icon: FiShield },
              { label: 'SEO Experts', icon: FiSearch },
              { label: 'Operations Lead', icon: FiSettings },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-3xl border border-brand-gold/5 flex flex-col items-center text-center group cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-brand-beige rounded-2xl flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                  <cat.icon size={28} />
                </div>
                <h3 className="font-bold text-brand-dark">{cat.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="py-24 lg:py-40 bg-brand-dark text-brand-cream overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <Badge variant="outline" className="border-brand-gold text-brand-gold mb-6">Seamless Process</Badge>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-12 leading-tight">Master the Creator <br /> <span className="text-brand-gold">Workflow</span> in 3 Steps</h2>
              
              <div className="space-y-12">
                {[
                  { step: '01', title: 'Curate Your Vision', desc: 'Post your project requirements and brand guidelines to our elite dashboard.' },
                  { step: '02', title: 'Match with Elites', desc: 'Our AI-powered system connects you with the top 3 professionals suited for your niche.' },
                  { step: '03', title: 'Scale Your Brand', desc: 'Manage your entire creative team and assets through our unified workspace.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-3xl font-display font-black text-brand-gold/30">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-brand-beige/50">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button onClick={() => navigate('/auth/role-select')} variant="primary" className="mt-16 h-14">Get Started Now</Button>
            </div>
            
            <div className="relative">
              <div className="relative aspect-square rounded-[40px] overflow-hidden border-8 border-white/5 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000" alt="Dashboard" className="object-cover w-full h-full opacity-80" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
                 <div className="absolute bottom-10 left-10 right-10">
                   <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                      <p className="text-white font-bold italic mb-2">"This transformed my channel's growth."</p>
                      <p className="text-xs text-brand-gold uppercase tracking-widest">— Alex Hormozi (Mock)</p>
                   </div>
                 </div>
              </div>
              {/* Floating accents */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-bold italic mb-6">Why Elite Creators Choose Us</h2>
            <p className="text-brand-dark/60">Quality is not an accident. It's our standard.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: FiShield, title: 'Vetted Excellence', desc: 'Only the top 1% of creative professionals pass our rigorous vetting process.' },
              { icon: FiZap, title: 'Instant Scalability', desc: 'Scale your team up or down instantly based on your publishing schedule.' },
              { icon: FiStar, title: 'Dedicated Support', desc: 'Every partnership is managed by a dedicated account executive.' },
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-brand-beige rounded-full flex items-center justify-center text-brand-gold mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-brand-dark/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 bg-brand-beige/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold italic mb-6">What the Giants Say</h2>
              <p className="text-brand-dark/60">Success stories from the forefront of the creator economy.</p>
            </div>
            <div className="flex gap-4">
               <button className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all"><FiArrowRight className="rotate-180" /></button>
               <button className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all"><FiArrowRight /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-12 relative overflow-hidden">
               <FiStar className="absolute top-10 right-10 text-brand-gold opacity-10" size={80} />
               <div className="flex gap-1 mb-8">
                 {[1,2,3,4,5].map(i => <FiStar key={i} className="text-brand-gold fill-current" />)}
               </div>
               <p className="text-2xl font-display italic mb-10 leading-relaxed text-brand-dark">
                 "Finding quality editors was my biggest bottleneck. Creator Brand connected me with my lead editor in 48 hours. We haven't looked back."
               </p>
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-brand-beige" />
                  <div>
                    <p className="font-bold text-brand-dark">Marques Brownlee (Projected)</p>
                    <p className="text-xs text-brand-dark/40 uppercase tracking-widest">Tech Creator</p>
                  </div>
               </div>
            </Card>
            
            <Card className="p-12 relative overflow-hidden">
               <FiHeart className="absolute top-10 right-10 text-brand-gold opacity-10" size={80} />
               <div className="flex gap-1 mb-8">
                 {[1,2,3,4,5].map(i => <FiStar key={i} className="text-brand-gold fill-current" />)}
               </div>
               <p className="text-2xl font-display italic mb-10 leading-relaxed text-brand-dark">
                 "The growth strategy I received was worth 10x the investment. If you're serious about your brand, this is the only platform that matters."
               </p>
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-brand-beige" />
                  <div>
                    <p className="font-bold text-brand-dark">MrBeast Staff (Projected)</p>
                    <p className="text-xs text-brand-dark/40 uppercase tracking-widest">Production Manager</p>
                  </div>
               </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold italic mb-6">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { q: "How do you vet the creative professionals?", a: "Every professional undergoes a 3-stage verification: Portfolio Review, Technical Interview, and Soft Skills Assessment. Only 3% of applicants are accepted." },
              { q: "Is there a subscription fee?", a: "We offer both pay-per-project models and dedicated monthly retainer plans for scaling creators." },
              { q: "What if I'm not satisfied with the work?", a: "We offer a 100% Satisfaction Guarantee. If a project doesn't meet your brand standards, we provide a full revision or match you with a new expert." },
              { q: "Can I hire a full production team?", a: "Yes, our 'Scale' plan allows you to assemble an entire creative squad managed by a dedicated project lead." },
            ].map((faq, i) => (
              <div key={i} className="border border-brand-gold/10 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-brand-beige/20 transition-colors"
                >
                  <span className="font-bold text-brand-dark">{faq.q}</span>
                  <FiChevronDown className={`text-brand-gold transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <motion.div 
                  initial={false}
                  animate={{ height: activeFaq === i ? 'auto' : 0, opacity: activeFaq === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6 text-brand-dark/60 leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Section (Final) */}
      <section className="py-20 lg:py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-brand-dark rounded-[60px] p-12 lg:p-24 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.1)_0,transparent_50%)]" />
              <div className="relative z-10">
                <Badge variant="outline" className="border-brand-gold text-brand-gold mb-8">Ready to Scale?</Badge>
                <h2 className="text-5xl md:text-7xl font-display font-bold text-brand-cream italic mb-10">Build Your Creator <br /> Legacy Today</h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Button onClick={() => navigate('/auth/role-select')} variant="primary" className="h-16 px-12 text-lg">Apply as a Creator</Button>
                  <Button onClick={() => navigate('/auth/role-select')} variant="outline" className="h-16 px-12 text-lg border-white/10 text-white hover:bg-white/5">Join as Talent</Button>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
