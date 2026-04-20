import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiPaperclip, FiMoreVertical, FiCheck, FiClock, FiDollarSign, FiInfo } from 'react-icons/fi';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';

const Chat = () => {
  const [selectedContact, setSelectedContact] = useState(1);
  const [message, setMessage] = useState('');

  const contacts = [
    { id: 1, name: 'Marcus Thorne', role: 'Senior Video Editor', status: 'Online', image: 'https://i.pravatar.cc/100?img=2' },
    { id: 2, name: 'Elena Vance', role: 'Growth Strategist', status: 'Offline', image: 'https://i.pravatar.cc/100?img=1' },
    { id: 3, name: 'Sofia Rodriguez', role: 'Colorist', status: 'Online', image: 'https://i.pravatar.cc/100?img=3' },
  ];

  const messages = [
    { id: 1, senderId: 2, text: "Hey! I've reviewed the brand guidelines for the new project.", time: '10:30 AM' },
    { id: 2, senderId: 'me', text: "Great. Did the moodboard make sense for the luxury aesthetic?", time: '10:32 AM' },
    { id: 3, senderId: 2, text: "Absolutely. I'm thinking of using a more muted gold palette for the overlays.", time: '10:35 AM' },
    { id: 4, senderId: 2, text: "I'll send over a draft conceptual edit for the first 30 seconds by tonight.", time: '10:36 AM' },
  ];

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* 1. Contacts Sidebar */}
      <div className="w-80 flex flex-col gap-4">
        <div className="flex items-center justify-between px-2">
           <h2 className="text-xl font-display font-bold text-brand-dark">Messages</h2>
           <Badge variant="primary">3 New</Badge>
        </div>
        <div className="flex-grow overflow-y-auto space-y-2 pr-2">
           {contacts.map((contact) => (
             <div 
               key={contact.id}
               onClick={() => setSelectedContact(contact.id)}
               className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${selectedContact === contact.id ? 'bg-brand-dark border-brand-dark' : 'bg-white border-brand-gold/10 hover:border-brand-gold/50'}`}
             >
                <div className="flex items-center gap-4">
                    <div className="relative">
                       <img src={contact.image} className="w-12 h-12 rounded-xl object-cover" alt={contact.name} />
                       <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${contact.status === 'Online' ? 'bg-green-500' : 'bg-brand-dark/20'}`} />
                    </div>
                    <div className="flex-grow min-w-0">
                       <h4 className={`font-bold text-sm truncate ${selectedContact === contact.id ? 'text-white' : 'text-brand-dark'}`}>{contact.name}</h4>
                       <p className={`text-[10px] uppercase font-bold tracking-tighter truncate ${selectedContact === contact.id ? 'text-brand-gold' : 'text-brand-gold'}`}>{contact.role}</p>
                    </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* 2. Main Chat Area */}
      <div className="flex-grow flex flex-col bg-white rounded-[32px] border border-brand-gold/10 overflow-hidden shadow-sm">
        {/* Chat Header */}
        <header className="p-6 border-b border-brand-gold/10 flex justify-between items-center bg-brand-cream/10">
           <div className="flex items-center gap-4">
              <img src={contacts.find(c => c.id === selectedContact)?.image} className="w-10 h-10 rounded-xl" alt="Selected" />
              <div>
                 <h3 className="font-bold text-brand-dark">{contacts.find(c => c.id === selectedContact)?.name}</h3>
                 <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">{contacts.find(c => c.id === selectedContact)?.status}</p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <Button variant="outline" className="py-2 px-4 text-xs">Project Info</Button>
              <button className="p-2 text-brand-dark/40 hover:text-brand-dark"><FiMoreVertical /></button>
           </div>
        </header>

        {/* Message Thread */}
        <div className="flex-grow overflow-y-auto p-8 space-y-8">
           {messages.map((msg) => (
             <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] group ${msg.senderId === 'me' ? 'text-right' : 'text-left'}`}>
                   <div className={`inline-block px-6 py-4 rounded-2xl text-sm leading-relaxed ${msg.senderId === 'me' ? 'bg-brand-dark text-white rounded-tr-none shadow-lg' : 'bg-brand-beige text-brand-dark rounded-tl-none'}`}>
                      {msg.text}
                   </div>
                   <p className="text-[10px] text-brand-dark/20 font-bold mt-2 uppercase">{msg.time}</p>
                </div>
             </div>
           ))}
        </div>

        {/* Input Area */}
        <footer className="p-6 bg-brand-cream/5 border-t border-brand-gold/10">
           <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-brand-gold/5 shadow-inner">
              <button className="p-3 text-brand-dark/40 hover:text-brand-gold transition-colors"><FiPaperclip size={20} /></button>
              <input 
                type="text" 
                placeholder="Message Marcus..." 
                className="flex-grow bg-transparent outline-none py-2 text-sm font-body text-brand-dark"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button variant="primary" className="py-3 px-6 rounded-xl">
                 <FiSend />
              </Button>
           </div>
        </footer>
      </div>

      {/* 3. Right Project Tracking Sidebar (Optional/Included) */}
      <div className="w-80 space-y-6">
         <Card className="p-6">
            <h3 className="text-sm font-bold text-brand-dark uppercase tracking-widest mb-6 border-b border-brand-gold/10 pb-4">Project Context</h3>
            
            <div className="space-y-6">
               <div>
                  <p className="text-[10px] text-brand-dark/40 font-bold uppercase mb-2">Active Project</p>
                  <h4 className="font-bold text-brand-dark">High-Fashion YouTube Lookbook</h4>
                  <Badge variant="cream" className="mt-2 text-[8px]">In Progress</Badge>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-brand-beige/30 p-4 rounded-xl">
                     <FiDollarSign className="text-brand-gold mb-2" />
                     <p className="text-[10px] font-bold text-brand-dark/40 uppercase">Budget</p>
                     <p className="font-bold text-sm text-brand-dark">$2,500</p>
                  </div>
                  <div className="bg-brand-beige/30 p-4 rounded-xl">
                     <FiClock className="text-brand-gold mb-2" />
                     <p className="text-[10px] font-bold text-brand-dark/40 uppercase">Deadline</p>
                     <p className="font-bold text-sm text-brand-dark">Oct 24</p>
                  </div>
               </div>

               <div className="space-y-3">
                  <p className="text-[10px] text-brand-dark/40 font-bold uppercase">Milestones</p>
                  <div className="flex items-center gap-3">
                     <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-[10px]"><FiCheck /></div>
                     <span className="text-xs text-brand-dark font-medium">Concept Finalized</span>
                  </div>
                  <div className="flex items-center gap-3 opacity-40">
                     <div className="w-4 h-4 rounded-full border border-brand-dark flex items-center justify-center text-brand-dark text-[10px]"></div>
                     <span className="text-xs text-brand-dark font-medium">First Draft Review</span>
                  </div>
               </div>

               <Button variant="primary" className="w-full py-3 text-xs bg-brand-gold text-brand-dark border-none">Hire Confirmation</Button>
            </div>
         </Card>

         <Card className="p-6 border-dashed border-brand-gold/30 flex items-center gap-4 cursor-pointer hover:bg-white transition-colors">
            <FiInfo className="text-brand-gold" />
            <p className="text-[10px] font-bold text-brand-dark uppercase tracking-widest">Safety & Escrow Enabled</p>
         </Card>
      </div>
    </div>
  );
};

export default Chat;
