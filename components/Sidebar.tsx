
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bot, 
  MessageSquare, 
  BarChart3, 
  FlaskConical,
  Settings,
  LogOut,
  Users
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Hub', path: '/dashboard' },
    { icon: <Bot size={20} />, label: 'AI Employees', path: '/dashboard/employees', badge: '3' },
    { icon: <MessageSquare size={20} />, label: 'Inbox', path: '/dashboard/inbox', badge: '12' },
    { icon: <BarChart3 size={20} />, label: 'Analytics', path: '/dashboard/analytics' },
    { icon: <FlaskConical size={20} />, label: 'AI Lab', path: '/dashboard/lab' },
  ];

  return (
    <aside className="w-64 h-full bg-slate-900 text-white flex flex-col shrink-0">
      <div className="p-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-white">C</div>
          <span className="text-xl font-bold tracking-tight">CLAWDUBAI</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) => `
              flex items-center justify-between px-4 py-3 rounded-xl transition-all
              ${isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
            `}
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        <div className="pt-8 pb-4">
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Workspace</p>
          <NavLink
            to="/dashboard/team"
            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
          >
            <Users size={20} />
            <span className="font-medium">Team Management</span>
          </NavLink>
          <NavLink
            to="/dashboard/settings"
            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </NavLink>
        </div>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-6">
          <img src="https://picsum.photos/seed/ahmed/40" alt="Avatar" className="w-10 h-10 rounded-full border border-slate-700" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Ahmed Mansoori</p>
            <p className="text-xs text-slate-500 truncate">Owner</p>
          </div>
        </div>
        <button className="flex items-center gap-3 w-full px-4 py-2 text-slate-400 hover:text-white transition-colors">
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
