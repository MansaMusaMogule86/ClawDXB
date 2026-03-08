
import React, { useState, useRef, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Video, 
  Search, 
  Mic, 
  Volume2, 
  Sparkles,
  Upload,
  Download,
  AlertCircle,
  Globe
} from 'lucide-react';
import { 
  generateImage, 
  generateVideoFromText, 
  searchDubaiInsights, 
  generateSpeech,
  decodeBase64,
  decodeAudioData
} from '../services/geminiService';

const LabPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'image' | 'video' | 'search' | 'voice'>('image');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [sources, setSources] = useState<string[]>([]);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  // Mandatory API Key selection for paid models
  const ensureApiKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await aistudio.openSelectKey();
      }
    }
  };

  const handleGenerateImage = async () => {
    // Pro Image model requires key selection
    await ensureApiKey();
    setLoading(true);
    setResult(null);
    try {
      const img = await generateImage(prompt, aspectRatio, imageSize);
      setResult(img);
    } catch (e: any) {
      console.error(e);
      // Reset key selection if entity not found (project billing issues)
      if (e.message?.includes("Requested entity was not found.")) {
        const aistudio = (window as any).aistudio;
        if (aistudio) await aistudio.openSelectKey();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateVideo = async () => {
    // Veo model requires key selection
    await ensureApiKey();
    setLoading(true);
    setResult(null);
    try {
      const vid = await generateVideoFromText(prompt, aspectRatio as any);
      setResult(vid);
    } catch (e: any) {
      console.error(e);
      if (e.message?.includes("Requested entity was not found.")) {
        const aistudio = (window as any).aistudio;
        if (aistudio) await aistudio.openSelectKey();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    setResult(null);
    try {
      const data = await searchDubaiInsights(prompt);
      setResult(data.text);
      setSources(data.sources);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleTTS = async () => {
    setLoading(true);
    try {
      const audioData = await generateSpeech(prompt);
      if (audioData) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const buffer = await decodeAudioData(decodeBase64(audioData), audioContextRef.current);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContextRef.current.destination);
        source.start();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold mb-4 uppercase tracking-wider">
          <Sparkles size={14} /> Gemini Advanced AI Laboratory
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Experimental Features</h1>
        <p className="text-slate-500 font-medium">Test next-gen content generation for your AI employees.</p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-10">
        {[
          { id: 'image', label: 'Image Gen', icon: <ImageIcon size={18} /> },
          { id: 'video', label: 'Veo Video', icon: <Video size={18} /> },
          { id: 'search', label: 'Smart Search', icon: <Search size={18} /> },
          { id: 'voice', label: 'Voice TTS', icon: <Volume2 size={18} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as any); setResult(null); setPrompt(''); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-sm
              ${activeTab === tab.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Prompt / Instruction</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe what you want to ${activeTab}...`}
              className="w-full h-32 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none text-slate-700 font-medium"
            />
          </div>

          {(activeTab === 'image' || activeTab === 'video') && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Aspect Ratio</label>
                <select 
                  value={aspectRatio} 
                  onChange={(e) => setAspectRatio(e.target.value as any)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-white font-medium outline-none"
                >
                  <option value="1:1">1:1 Square</option>
                  <option value="16:9">16:9 Landscape</option>
                  <option value="9:16">9:16 Portrait</option>
                </select>
              </div>
              {activeTab === 'image' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Resolution</label>
                  <select 
                    value={imageSize} 
                    onChange={(e) => setImageSize(e.target.value as any)}
                    className="w-full p-3 rounded-xl border border-slate-200 bg-white font-medium outline-none"
                  >
                    <option value="1K">1K HD</option>
                    <option value="2K">2K Super HD</option>
                    <option value="4K">4K Ultra HD</option>
                  </select>
                </div>
              )}
            </div>
          )}

          <button
            onClick={
              activeTab === 'image' ? handleGenerateImage : 
              activeTab === 'video' ? handleGenerateVideo : 
              activeTab === 'search' ? handleSearch : handleTTS
            }
            disabled={loading || !prompt}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all
              ${loading || !prompt ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'}`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <><Sparkles size={20} /> Generate</>
            )}
          </button>
        </div>

        {/* Output */}
        <div className="min-h-[400px] flex flex-col">
          <div className="flex-1 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-300 flex items-center justify-center p-4 relative overflow-hidden">
            {!result && !loading && (
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm">
                  {activeTab === 'image' ? <ImageIcon size={32} /> : activeTab === 'video' ? <Video size={32} /> : <Search size={32} />}
                </div>
                <p className="text-slate-400 font-bold">Output Preview</p>
                <p className="text-slate-400 text-sm">Your results will appear here</p>
              </div>
            )}

            {loading && (
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                </div>
                <div>
                  <p className="text-slate-900 font-bold">Dreaming up your content...</p>
                  <p className="text-slate-500 text-sm italic">This usually takes 10-20 seconds</p>
                </div>
              </div>
            )}

            {result && activeTab === 'image' && (
              <img src={result} alt="Generated" className="max-w-full max-h-full rounded-2xl shadow-xl" />
            )}

            {result && activeTab === 'video' && (
              <video src={result} controls className="max-w-full max-h-full rounded-2xl shadow-xl" />
            )}

            {result && activeTab === 'search' && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 max-h-full overflow-auto w-full">
                <h4 className="text-lg font-bold mb-4 flex items-center gap-2"><Globe className="text-blue-500" size={20} /> Real-time Dubai Insights</h4>
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{result}</p>
                {sources.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Sources Grounding</p>
                    <div className="flex flex-wrap gap-2">
                      {sources.map((s, i) => (
                        <a key={i} href={s} target="_blank" rel="noreferrer" className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg font-bold hover:bg-blue-100 truncate max-w-xs">
                          {s}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {result && (
            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50">
                <Download size={18} /> Save to Workspace
              </button>
              <button className="px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-bold hover:bg-emerald-100">
                Post to WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LabPage;
