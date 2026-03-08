
import React from 'react';
import { Bot, Plus, Settings, Pause, Play, MoreVertical, Star } from 'lucide-react';
import { AI_EMPLOYEES } from '../constants';

const AIEmployeesPage: React.FC = () => {
  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Digital Workforce</h1>
          <p className="text-slate-500 font-medium">Manage and configure your active AI employees.</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">
          <Plus size={20} /> Hire New Employee
        </button>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {AI_EMPLOYEES.map((emp) => (
          <div key={emp.id} className="bg-white rounded-[32px] border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
            <div className="h-28 bg-gradient-to-br from-emerald-500 to-teal-600 p-6 relative">
              <div className="absolute -bottom-10 left-8">
                <img src={emp.avatarUrl} alt={emp.name} className="w-20 h-20 rounded-3xl border-4 border-white object-cover shadow-lg" />
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <span className="bg-emerald-400/20 text-white text-[10px] font-bold px-2 py-1 rounded-full border border-white/20 uppercase">Online</span>
              </div>
            </div>
            
            <div className="pt-14 px-8 pb-8 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{emp.name}</h3>
                  <p className="text-emerald-600 font-bold text-sm">{emp.role}</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star size={14} fill="currentColor" /> 4.9
                </div>
              </div>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                {emp.description}
              </p>

              <div className="grid grid-cols-3 gap-2 mb-8">
                <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Convos</p>
                  <p className="text-sm font-bold text-slate-900">412</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Satisf.</p>
                  <p className="text-sm font-bold text-slate-900">98%</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Uptime</p>
                  <p className="text-sm font-bold text-slate-900">24/7</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                  <Settings size={16} /> Configure
                </button>
                <button className="px-4 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all">
                  <Pause size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Card */}
        <button className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] p-8 flex flex-col items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-300 transition-all group min-h-[400px]">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
            <Plus size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Hire More AI Staff</h3>
          <p className="text-sm font-medium text-center">Add another specialized AI employee to your workforce.</p>
        </button>
      </div>
    </div>
  );
};

export default AIEmployeesPage;
