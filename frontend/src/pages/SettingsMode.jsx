import React, { useState, useEffect } from 'react';
import { Box, Sparkles, Terminal, ListTodo, Server, Layout, CheckCircle, AlertCircle } from 'lucide-react';

export default function SettingsMode() {
  const [selectedLlm, setSelectedLlm] = useState(localStorage.getItem('ant_llm_provider') || 'ollama');
  const [selectedModel, setSelectedModel] = useState(localStorage.getItem('ant_llm_model') || '');
  const [selectedPm, setSelectedPm] = useState(localStorage.getItem('ant_pm_provider') || 'jira');
  
  // States
  const [llmKey, setLlmKey] = useState(localStorage.getItem('ant_llm_key') || '');
  const [pmBaseUrl, setPmBaseUrl] = useState(localStorage.getItem('ant_pm_url') || '');
  const [pmEmail, setPmEmail] = useState(localStorage.getItem('ant_pm_email') || '');
  const [pmKey, setPmKey] = useState(localStorage.getItem('ant_pm_key') || '');

  const AVAILABLE_MODELS = {
      groq: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'],
      ollama: ['llama3', 'mistral', 'qwen'],
      gemini: ['gemini-1.5-pro', 'gemini-1.5-flash']
  };

  useEffect(() => {
      // Auto-select first model if missing when switching providers
      if(AVAILABLE_MODELS[selectedLlm] && !AVAILABLE_MODELS[selectedLlm].includes(selectedModel)) {
          setSelectedModel(AVAILABLE_MODELS[selectedLlm][0]);
      }
  }, [selectedLlm]);

  const handleSaveLlm = () => {
    localStorage.setItem('ant_llm_provider', selectedLlm);
    localStorage.setItem('ant_llm_model', selectedModel);
    localStorage.setItem('ant_llm_key', llmKey);
    alert('LLM Config + Model Saved securely to local browser storage.');
  };

  const handleSavePm = () => {
    localStorage.setItem('ant_pm_provider', selectedPm);
    localStorage.setItem('ant_pm_url', pmBaseUrl);
    localStorage.setItem('ant_pm_email', pmEmail);
    localStorage.setItem('ant_pm_key', pmKey);
    alert('PM Config Saved securely to local browser storage.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LLM Connection Setup */}
        <div className="bg-surface border border-borderDim rounded-2xl p-6 flex flex-col relative overflow-hidden">
           <h3 className="text-lg font-medium text-white mb-6 flex items-center">
             <span className="w-1.5 h-6 bg-primary rounded-r-md mr-3 shadow-[0_0_8px_#00f7ff]" />
             1. LLM Setup
           </h3>

           <div className="space-y-4">
              <div>
                 <span className="text-textMuted text-xs font-mono mb-1 block">SELECT PROVIDER</span>
                 <select 
                   value={selectedLlm} 
                   onChange={(e) => setSelectedLlm(e.target.value)}
                   className="w-full bg-background border border-borderDim rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-primary"
                 >
                   <option value="ollama">Ollama (Local)</option>
                   <option value="groq">GROQ</option>
                   <option value="gemini">Google Gemini</option>
                 </select>
              </div>

              <div>
                 <span className="text-textMuted text-xs font-mono mb-1 block">SELECT ARCHITECTURE TARGET (MODEL)</span>
                 <select 
                   value={selectedModel} 
                   onChange={(e) => setSelectedModel(e.target.value)}
                   className="w-full bg-background border border-borderDim rounded-md px-4 py-3 text-sm text-primary font-mono focus:outline-none focus:border-primary"
                 >
                   {AVAILABLE_MODELS[selectedLlm]?.map(m => (
                       <option key={m} value={m}>{m}</option>
                   ))}
                 </select>
              </div>

              {(selectedLlm === 'groq' || selectedLlm === 'gemini' || selectedLlm === 'ollama') && (
                 <div>
                    <span className="text-textMuted text-xs font-mono mb-1 block">API KEY OR BASE URL</span>
                    <input type="password" value={llmKey} onChange={e => setLlmKey(e.target.value)} placeholder="Enter API Key" className="w-full bg-background border border-borderDim rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-primary font-mono" />
                 </div>
              )}
           </div>

           <div className="mt-6 border-t border-borderDim/50 pt-4">
              <button onClick={handleSaveLlm} className="px-5 py-2.5 bg-primary text-background font-bold border border-primary rounded-md hover:bg-primary/90 transition-all font-mono text-xs uppercase shadow-[0_0_15px_rgba(0,247,255,0.3)]">
                 Secure & Save LLM Target
              </button>
           </div>
        </div>

        {/* PM Tool Connection Setup */}
        <div className="bg-surface border border-borderDim rounded-2xl p-6 flex flex-col relative overflow-hidden">
           <h3 className="text-lg font-medium text-white mb-6 flex items-center">
             <span className="w-1.5 h-6 bg-accent rounded-r-md mr-3 shadow-[0_0_8px_#9d00ff]" />
             2. PM Tool Setup
           </h3>

           <div className="space-y-4">
              <select 
                value={selectedPm} 
                onChange={(e) => setSelectedPm(e.target.value)}
                className="w-full bg-background border border-borderDim rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
              >
                <option value="jira">Atlassian Jira</option>
                <option value="ado">Azure DevOps</option>
              </select>

              {selectedPm === 'jira' && (
                 <>
                   <div>
                      <span className="text-textMuted text-xs font-mono mb-1 block">JIRA BASE URL</span>
                      <input type="text" value={pmBaseUrl} onChange={e => setPmBaseUrl(e.target.value)} placeholder="https://yourdomain.atlassian.net" className="w-full bg-background border border-borderDim rounded-md px-3 py-2 text-sm text-white focus:outline-none font-mono focus:border-accent" />
                   </div>
                   <div>
                      <span className="text-textMuted text-xs font-mono mb-1 block">EMAIL ADDRESS</span>
                      <input type="email" value={pmEmail} onChange={e => setPmEmail(e.target.value)} placeholder="user@company.com" className="w-full bg-background border border-borderDim rounded-md px-3 py-2 text-sm text-white focus:outline-none font-mono focus:border-accent" />
                   </div>
                   <div>
                      <span className="text-textMuted text-xs font-mono mb-1 block">API TOKEN</span>
                      <input type="password" value={pmKey} onChange={e => setPmKey(e.target.value)} placeholder="••••••••••••" className="w-full bg-background border border-borderDim rounded-md px-3 py-2 text-sm text-white focus:outline-none font-mono focus:border-accent" />
                   </div>
                 </>
               )}
           </div>

           <div className="mt-6 border-t border-borderDim/50 pt-4">
              <button onClick={handleSavePm} className="px-5 py-2.5 bg-accent text-white font-bold border border-accent rounded-md hover:bg-accent/90 transition-all shadow-[0_0_15px_rgba(157,0,255,0.3)] font-mono text-xs uppercase tracking-wider">
                 Secure & Save PM Target
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
