
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  MessageCircle, 
  Zap, 
  Clock, 
  Wallet,
  ArrowUpRight,
  MoreVertical,
  Plus
} from 'lucide-react';
import { AI_EMPLOYEES } from '../constants';

const data = [
  { name: 'Mon', ai: 400, human: 240 },
  { name: 'Tue', ai: 300, human: 139 },
  { name: 'Wed', ai: 200, human: 980 },
  { name: 'Thu', ai: 278, human: 390 },
  { name: 'Fri', ai: 189, human: 480 },
  { name: 'Sat', ai: 239, human: 380 },
  { name: 'Sun', ai: 349, human: 430 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Good morning, Ahmed</h1>
          <p className="text-slate-500 font-medium">Here's your AI workforce performance today.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm">
            Generate Report
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">
            <Plus size={20} /> Hire AI Employee
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Active Conversations', value: '24', change: '+12%', icon: <MessageCircle />, color: 'bg-blue-500' },
          { title: 'Response Rate', value: '98%', change: '+2%', icon: <Zap />, color: 'bg-emerald-500' },
          { title: 'Hours Saved', value: '185', change: '+15h', icon: <Clock />, color: 'bg-amber-500' },
          { title: 'Cost Savings', value: 'AED 12,400', change: '+23%', icon: <Wallet />, color: 'bg-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                {stat.icon}
              </div>
              <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
                {stat.change} <ArrowUpRight size={14} />
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900">Conversation Volume</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg">7 Days</button>
              <button className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600">30 Days</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="ai" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Employees Status */}
        <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Digital Workforce</h3>
          <div className="space-y-4">
            {AI_EMPLOYEES.slice(0, 3).map((emp) => (
              <div key={emp.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all group">
                <div className="flex items-center gap-4">
                  <img src={emp.avatarUrl} alt={emp.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-slate-900 leading-none mb-1">{emp.name}</p>
                    <p className="text-xs text-slate-500">{emp.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    Active
                  </div>
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-sm font-bold text-emerald-600 bg-emerald-50 rounded-2xl hover:bg-emerald-100 transition-colors mt-4">
              Manage All Employees
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
