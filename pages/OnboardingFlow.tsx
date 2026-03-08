
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Bot, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  ChevronLeft,
  Globe
} from 'lucide-react';
import { AI_EMPLOYEES } from '../constants';

const OnboardingFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedAI, setSelectedAI] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else navigate('/dashboard');
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="p-6 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold text-white">C</div>
            <span className="text-xl font-bold tracking-tight">CLAWDUBAI</span>
          </div>
          <div className="flex items-center gap-6">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${step === s ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : step > s ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                  {step > s ? <CheckCircle2 size={16} /> : s}
                </div>
                {s < 4 && <div className="w-8 h-0.5 bg-slate-100" />}
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-slate-400 hover:text-slate-600">Skip to Dashboard</button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-10">
          
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Building2 size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Tell us about your business</h2>
                <p className="text-slate-500 font-medium">We'll tailor your AI employees based on your industry.</p>
              </div>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Company Name</label>
                    <input type="text" placeholder="e.g. Dubai Marina Realty" className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Industry</label>
                    <select className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500">
                      <option>Real Estate</option>
                      <option>E-commerce</option>
                      <option>Healthcare</option>
                      <option>Construction</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Free Zone / Mainland</label>
                  <select className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500">
                    <option>Mainland Dubai</option>
                    <option>DMCC</option>
                    <option>DIFC</option>
                    <option>DSO</option>
                    <option>JAFZA</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Bot size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Choose your first employee</h2>
                <p className="text-slate-500 font-medium">Select a specialized AI based on your needs.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {AI_EMPLOYEES.map((emp) => (
                  <button
                    key={emp.id}
                    onClick={() => setSelectedAI(emp.id)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left group
                      ${selectedAI === emp.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 hover:border-emerald-200 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img src={emp.avatarUrl} alt="" className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-emerald-700">{emp.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{emp.industry}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">{emp.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
              <div>
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageSquare size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Connect WhatsApp</h2>
                <p className="text-slate-500 font-medium">Link your business number to start chatting.</p>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
                <div className="w-48 h-48 bg-white p-4 rounded-2xl mx-auto mb-6 shadow-sm flex items-center justify-center">
                  {/* Mock QR */}
                  <div className="w-full h-full bg-slate-100 border-4 border-slate-200 flex flex-col items-center justify-center text-slate-300">
                    <span className="text-[10px] font-bold uppercase mb-2">Connect Link</span>
                    <Globe size={40} />
                  </div>
                </div>
                <p className="text-sm font-bold text-slate-600">Scan this code with your WhatsApp app</p>
                <p className="text-xs text-slate-400 mt-2">Open WhatsApp &gt; Settings &gt; Linked Devices</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
              <div>
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-200">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Your workforce is ready!</h2>
                <p className="text-slate-500 font-medium">Amina is now being trained on your company data.</p>
              </div>
              <div className="bg-emerald-50 p-6 rounded-2xl text-left border border-emerald-100">
                <h4 className="font-bold text-emerald-800 mb-2">Next Steps:</h4>
                <ul className="space-y-3 text-sm text-emerald-700">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Amina will greet your first customer on WhatsApp.</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Monitor sentiment and ROI in the dashboard.</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Add product catalogs in Settings to boost performance.</li>
                </ul>
              </div>
            </div>
          )}

          <div className="mt-10 flex gap-4">
            <button
              onClick={handleBack}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-slate-400 hover:text-slate-600 transition-all"
            >
              <ChevronLeft size={20} /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={step === 2 && !selectedAI}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white transition-all shadow-lg
                ${(step === 2 && !selectedAI) ? 'bg-slate-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'}`}
            >
              {step === 4 ? 'Launch Platform' : 'Continue'} <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OnboardingFlow;
