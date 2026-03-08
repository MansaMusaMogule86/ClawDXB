
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PlayCircle, 
  MessageCircle, 
  Smartphone, 
  Globe, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { AI_EMPLOYEES } from '../constants';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold text-white">C</div>
            <span className="text-xl font-bold tracking-tight">CLAWDUBAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#solutions" className="text-sm font-medium text-slate-600 hover:text-emerald-600">Solutions</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-emerald-600">Pricing</a>
            <a href="#case-studies" className="text-sm font-medium text-slate-600 hover:text-emerald-600">Case Studies</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-slate-600">العربية</button>
            <Link to="/dashboard" className="text-sm font-semibold text-slate-900">Login</Link>
            <Link to="/onboarding" className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 bg-gradient-to-b from-emerald-50/50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-6 tracking-wide uppercase">
              🇦🇪 Made for Dubai Businesses
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.05] mb-8 tracking-tight">
              Hire AI Employees That <span className="text-emerald-600">Understand</span> Dubai.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Deploy multilingual AI staff in 24 hours. They speak Gulf Arabic dialects, know local regulations, and work 24/7 on WhatsApp for 1/10th the cost.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/onboarding" className="bg-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 group">
                Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                <PlayCircle size={24} className="text-emerald-600" /> Watch Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-slate-400 grayscale opacity-60">
              <div className="flex items-center gap-2"><ShieldCheck size={20} /> <span className="text-xs font-bold uppercase tracking-widest">SOC 2 Certified</span></div>
              <div className="flex items-center gap-2"><CheckCircle2 size={20} /> <span className="text-xs font-bold uppercase tracking-widest">PDPL Compliant</span></div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-400/10 blur-[120px] rounded-full"></div>
            <div className="relative bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-6 rotate-2 hover:rotate-0 transition-transform duration-700 cursor-default">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-700">A</div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-none">Amina</h3>
                    <p className="text-xs text-emerald-600 font-medium mt-1">Real Estate Agent</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Live Conversation</span>
                </div>
              </div>
              <div className="space-y-4 font-medium text-sm">
                <div className="flex justify-end">
                  <div className="bg-slate-100 p-3 rounded-2xl rounded-tr-none max-w-[80%] text-slate-800">
                    Inshallah looking for a 2BR in Downtown. Is the Ejari included?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-emerald-600 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-white">
                    أهلاً بك! Yes, for all our Downtown listings, the Ejari registration is fully handled by our team. Would you like to see available units in Burj Vista or Address Fountain Views?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { num: '10.5M', label: 'WhatsApp Users in UAE', icon: <MessageCircle /> },
              { num: '200+', label: 'Nationalities Supported', icon: <Globe /> },
              { num: '24/7', label: 'Availability', icon: <Clock /> },
              { num: '95%', label: 'Query Resolution Rate', icon: <ShieldCheck /> }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-bold mb-1">{stat.num}</h3>
                <p className="text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="solutions" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Meet Your Digital Workforce</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Each AI employee is pre-trained on specific Dubai industry regulations, local culture, and bilingual communication.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_EMPLOYEES.map((emp) => (
              <div key={emp.id} className="group border border-slate-100 rounded-3xl p-6 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all duration-300">
                <img src={emp.avatarUrl} alt={emp.name} className="w-16 h-16 rounded-2xl mb-6 object-cover shadow-lg" />
                <h3 className="text-xl font-bold text-slate-900 mb-1">{emp.name}</h3>
                <p className="text-emerald-600 text-sm font-bold mb-4">{emp.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{emp.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {emp.capabilities.map(cap => (
                    <span key={cap} className="text-[10px] font-bold bg-white px-2 py-1 rounded-full border border-slate-100 text-slate-500 uppercase tracking-tighter">
                      {cap}
                    </span>
                  ))}
                </div>
                <Link to="/onboarding" className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:text-emerald-600">
                  Hire {emp.name} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 text-white mb-6">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold">C</div>
              <span className="text-xl font-bold tracking-tight">CLAWDUBAI</span>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering Dubai's SMEs with next-gen AI workforce. Compliant with UAE PDPL and SOC 2.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-emerald-400">Real Estate</a></li>
              <li><a href="#" className="hover:text-emerald-400">Healthcare</a></li>
              <li><a href="#" className="hover:text-emerald-400">Construction</a></li>
              <li><a href="#" className="hover:text-emerald-400">E-commerce</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-emerald-400">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400">Careers</a></li>
              <li><a href="#" className="hover:text-emerald-400">Contact</a></li>
              <li><a href="#" className="hover:text-emerald-400">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
                <Globe size={18} />
              </div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
                <Smartphone size={18} />
              </div>
            </div>
            <p className="text-xs uppercase tracking-widest font-bold text-slate-600">Headquarters</p>
            <p className="text-sm mt-2">DIFC Innovation Hub, Dubai, UAE</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
