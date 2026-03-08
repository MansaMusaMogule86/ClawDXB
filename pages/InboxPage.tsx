
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Smile, 
  AlertCircle,
  CheckCircle2,
  Bot
} from 'lucide-react';

const conversations = [
  { id: '1', name: 'Zayed bin Sultan', phone: '+971 50 123 4567', preview: 'Can I view the villa in Jumeirah tomorrow?', time: '10:30 AM', status: 'active', ai: 'Amina' },
  { id: '2', name: 'Sara Miller', phone: '+971 56 987 6543', preview: 'The invoice amount is incorrect. Please check.', time: 'Yesterday', status: 'escalated', ai: 'Khalid' },
  { id: '3', name: 'Rashid Al Maktoum', phone: '+971 52 444 3322', preview: 'Thank you for the Ejari help!', time: 'Yesterday', status: 'resolved', ai: 'Amina' },
];

const InboxPage: React.FC = () => {
  const [selected, setSelected] = useState(conversations[0]);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar List */}
      <div className="w-96 border-r border-slate-200 bg-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Inbox</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelected(conv)}
              className={`w-full p-5 text-left border-b border-slate-50 transition-all flex gap-4
                ${selected.id === conv.id ? 'bg-emerald-50/50 border-l-4 border-l-emerald-600' : 'hover:bg-slate-50'}`}
            >
              <div className="w-12 h-12 bg-slate-100 rounded-full shrink-0 flex items-center justify-center font-bold text-slate-400">
                {conv.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-900 truncate">{conv.name}</h4>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{conv.time}</span>
                </div>
                <p className="text-sm text-slate-500 truncate mb-2">{conv.preview}</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">
                    <Bot size={12} className="text-emerald-600" />
                    <span className="text-[10px] font-bold text-slate-500">{conv.ai}</span>
                  </div>
                  {conv.status === 'escalated' && (
                    <span className="text-[10px] font-bold bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full uppercase tracking-tighter">Needs Human</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-slate-50 flex flex-col">
        {/* Chat Header */}
        <header className="bg-white p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
              {selected.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{selected.name}</h3>
              <p className="text-xs text-slate-500 font-medium">{selected.phone}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors">
              Take Over AI
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <MoreVertical size={20} />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="flex justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100">Today</span>
          </div>

          <div className="flex justify-end">
            <div className="max-w-[70%] bg-white p-4 rounded-3xl rounded-tr-none shadow-sm border border-slate-100">
              <p className="text-slate-800 text-sm leading-relaxed">
                Asalaam Alaikum, I am interested in the residential plot in Dubai Hills. Is the price negotiable?
              </p>
              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">10:28 AM</p>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[70%]">
              <div className="w-8 h-8 bg-emerald-100 rounded-full shrink-0 flex items-center justify-center font-bold text-emerald-700 text-xs">A</div>
              <div className="bg-emerald-600 p-4 rounded-3xl rounded-tl-none shadow-lg shadow-emerald-200/50 text-white">
                <p className="text-sm leading-relaxed">
                  وعليكم السلام! The current listed price for the Dubai Hills plot is AED 12.5M. However, we can discuss a small flexibility for serious cash buyers. Would you like a detailed payment plan?
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] font-bold uppercase opacity-60">AI: Amina</span>
                  <span className="text-[10px] font-bold uppercase opacity-60">10:30 AM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="max-w-[70%] bg-white p-4 rounded-3xl rounded-tr-none shadow-sm border border-slate-100">
              <p className="text-slate-800 text-sm leading-relaxed">
                Can I view the villa in Jumeirah tomorrow?
              </p>
              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">10:30 AM</p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="bg-white p-6 border-t border-slate-200">
          <div className="flex items-end gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-200">
            <button className="p-2 text-slate-400 hover:text-emerald-600"><Paperclip size={20} /></button>
            <textarea 
              placeholder="Type a message or press '/' for templates..." 
              className="flex-1 bg-transparent border-none outline-none resize-none h-12 py-3 text-sm font-medium text-slate-700 placeholder:text-slate-400"
            />
            <button className="p-2 text-slate-400 hover:text-emerald-600"><Smile size={20} /></button>
            <button className="bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-700">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InboxPage;
