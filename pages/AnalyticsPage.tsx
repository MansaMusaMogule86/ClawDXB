
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  Clock, 
  CheckCircle2, 
  DollarSign,
  Sparkles
} from 'lucide-react';

const resolutionData = [
  { name: 'AI Resolved', value: 87, color: '#10b981' },
  { name: 'Human Needed', value: 13, color: '#f43f5e' },
];

const ROI_DATA = [
  { name: 'Jan', savings: 15000, interactions: 450 },
  { name: 'Feb', savings: 18500, interactions: 520 },
  { name: 'Mar', savings: 22000, interactions: 680 },
  { name: 'Apr', savings: 28400, interactions: 890 },
];

const AnalyticsPage: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics & ROI</h1>
          <p className="text-slate-500 font-medium">Measuring the impact of your AI workforce.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-sm text-slate-600">
            Last 30 Days
          </div>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Conversations', value: '1,247', change: '+23%', icon: <Users size={20} />, trend: 'up' },
          { label: 'AI Resolution Rate', value: '87%', change: '+5%', icon: <CheckCircle2 size={20} />, trend: 'up' },
          { label: 'Avg Response Time', value: '1.2s', change: '-0.3s', icon: <Clock size={20} />, trend: 'down' },
          { label: 'Total Cost Savings', value: 'AED 45,200', change: '+18%', icon: <DollarSign size={20} />, trend: 'up' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-slate-50 rounded-xl text-slate-500">
                {kpi.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${kpi.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {kpi.change}
              </span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{kpi.label}</p>
            <h3 className="text-2xl font-bold text-slate-900">{kpi.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* ROI Graph */}
        <div className="lg:col-span-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            <TrendingUp size={24} className="text-emerald-500" /> Financial Impact (AED)
          </h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ROI_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="savings" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resolution Pie */}
        <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-slate-900 mb-8 w-full text-left">Resolution Outcome</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={resolutionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {resolutionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4 w-full">
            {resolutionData.map((item) => (
              <div key={item.name} className="flex justify-between items-center px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                  <span className="text-sm font-bold text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROI Summary Card */}
      <div className="bg-emerald-900 text-white p-10 rounded-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Your ROI Summary</h2>
            <p className="text-emerald-100 text-lg leading-relaxed mb-8">
              CLAWDUBAI has saved your business <span className="text-white font-bold">AED 124,000</span> this quarter. This is equivalent to hiring <span className="text-white font-bold">2.5 full-time human employees</span>.
            </p>
            <button className="bg-white text-emerald-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all flex items-center gap-2">
              <Sparkles size={20} /> Download Full ROI Report
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-800/50 p-6 rounded-3xl border border-emerald-700/50 text-center">
              <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-1">Total Savings</p>
              <h4 className="text-2xl font-bold">AED 45.2K</h4>
            </div>
            <div className="bg-emerald-800/50 p-6 rounded-3xl border border-emerald-700/50 text-center">
              <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-1">Human Effort Reduced</p>
              <h4 className="text-2xl font-bold">87%</h4>
            </div>
            <div className="bg-emerald-800/50 p-6 rounded-3xl border border-emerald-700/50 text-center">
              <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-1">Customer NPS</p>
              <h4 className="text-2xl font-bold">4.8/5</h4>
            </div>
            <div className="bg-emerald-800/50 p-6 rounded-3xl border border-emerald-700/50 text-center">
              <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-1">Bilingual Accuracy</p>
              <h4 className="text-2xl font-bold">99%</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
