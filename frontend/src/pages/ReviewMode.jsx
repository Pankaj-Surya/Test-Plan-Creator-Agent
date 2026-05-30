import React, { useState, useEffect } from 'react';
import { Loader2, Copy, CheckCircle, Send, ArrowRight, BookOpen } from 'lucide-react';

export default function ReviewMode({ story, contextPayload, onNext, testPlan, setTestPlan }) {
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState('');
  
  const [copied, setCopied] = useState(false);
  const [pushing, setPushing] = useState(false);
  const [pushStatus, setPushStatus] = useState('');
  
  const [confluencePushing, setConfluencePushing] = useState(false);
  const [confluenceStatus, setConfluenceStatus] = useState('');

  useEffect(() => {
     generatePlan();
  }, []);

  const generatePlan = async () => {
      setLoading(true);
      setErrorStatus('');
      try {
          const llm = {
              provider: localStorage.getItem('ant_llm_provider') || 'groq',
              modelId: localStorage.getItem('ant_llm_model') || '',
              apiKey: localStorage.getItem('ant_llm_key') || ''
          };
          
          const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/generate-plan`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ story, context: contextPayload, llm })
          });
          const data = await res.json();
          if(data.success) {
              setTestPlan(data.plan);
          } else {
              setErrorStatus(data.error || 'LLM Generation failed.');
          }
      } catch (err) {
          setErrorStatus('Failed to connect to backend.');
      } finally {
          setLoading(false);
      }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(testPlan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePushToJira = async () => {
    setPushing(true);
    setPushStatus('');
    try {
        const pm = {
            provider: localStorage.getItem('ant_pm_provider') || 'jira',
            baseUrl: localStorage.getItem('ant_pm_url') || '',
            email: localStorage.getItem('ant_pm_email') || '',
            apiKey: localStorage.getItem('ant_pm_key') || ''
        };

        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/push-jira`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ticketId: story?.id, testPlan, pm })
        });
        
        const data = await res.json();
        if(data.success) {
            setPushStatus('success');
        } else {
            console.error(data.error);
            setPushStatus('error');
        }
    } catch (err) {
        console.error(err);
        setPushStatus('error');
    } finally {
        setPushing(false);
        setTimeout(() => setPushStatus(''), 4000);
    }
  };

  const handlePushToConfluence = async () => {
    setConfluencePushing(true);
    setConfluenceStatus('');
    try {
        const pm = {
            provider: localStorage.getItem('ant_pm_provider') || 'jira',
            baseUrl: localStorage.getItem('ant_pm_url') || '',
            email: localStorage.getItem('ant_pm_email') || '',
            apiKey: localStorage.getItem('ant_pm_key') || ''
        };

        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/push-confluence`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ticketId: story?.id, testPlan, pm })
        });
        
        const data = await res.json();
        if(data.success) {
            setConfluenceStatus('success');
        } else {
            console.error(data.error);
            setConfluenceStatus('error');
        }
    } catch (err) {
        console.error(err);
        setConfluenceStatus('error');
    } finally {
        setConfluencePushing(false);
        setTimeout(() => setConfluenceStatus(''), 4000);
    }
  };

  return (
     <div className="bg-background/50 rounded-2xl p-6 lg:p-8 border border-borderDim animate-in fade-in space-y-6">
        <h3 className="text-xl font-medium text-white mb-6 flex items-center relative z-10">
          <span className="w-1.5 h-6 bg-accent rounded-r-md mr-3 shadow-[0_0_8px_#9d00ff]" />
          Test Plan Generation (B.L.A.S.T.)
        </h3>
        
        {loading ? (
             <div className="flex flex-col items-center justify-center py-20 animate-pulse text-accent">
                <Loader2 size={40} className="animate-spin mb-4" />
                <p className="font-mono text-sm">LLM Orchestrating test plan over {localStorage.getItem('ant_llm_model') || 'Neural Proxy'}. Hold tight.</p>
             </div>
        ) : errorStatus ? (
             <div className="p-4 bg-red-500/10 border border-red-500 rounded-md text-red-500">
                <p>{errorStatus}</p>
                <button onClick={generatePlan} className="mt-4 px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-500/20">Retry Generate</button>
             </div>
        ) : (
             <div className="space-y-4">
               <div className="bg-background border border-borderDim p-6 rounded-md max-h-[600px] overflow-y-auto w-full custom-scrollbar">
                   <pre className="text-sm font-sans whitespace-pre-wrap text-textMain leading-relaxed" dangerouslySetInnerHTML={{ __html: testPlan.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\|/g, '<span class="text-primary/50">|</span>').replace(/#/g, '<span class="text-accent font-bold">#</span>') }} />
               </div>

               <div className="flex flex-col items-end pt-4">
                   <div className="flex flex-wrap gap-3 justify-end">
                       <button 
                         onClick={handleCopy} 
                         className="px-5 py-2 border border-borderDim text-textMuted rounded hover:text-white hover:bg-white/5 transition-colors flex items-center"
                       >
                           {copied ? <><CheckCircle size={16} className="mr-2 text-green-400"/> Copied!</> : <><Copy size={16} className="mr-2"/> Copy Clipboard</>}
                       </button>
                       <button 
                         onClick={handlePushToJira} 
                         disabled={pushing}
                         className="px-5 py-2 bg-green-500/20 text-green-400 border border-green-500/40 rounded hover:bg-green-500/30 transition-all font-mono shadow-[0_0_15px_rgba(34,197,94,0.15)] disabled:opacity-50 flex items-center"
                       >
                           {pushing ? <Loader2 size={16} className="animate-spin mr-2" /> : <Send size={16} className="mr-2" />}
                           Push to Jira Ticket
                       </button>
                       <button 
                         onClick={handlePushToConfluence} 
                         disabled={confluencePushing}
                         className="px-5 py-2 bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded hover:bg-blue-500/30 transition-all font-mono shadow-[0_0_15px_rgba(59,130,246,0.15)] disabled:opacity-50 flex items-center"
                       >
                           {confluencePushing ? <Loader2 size={16} className="animate-spin mr-2" /> : <BookOpen size={16} className="mr-2" />}
                           Publish Space Page
                       </button>
                       <button 
                         onClick={onNext} 
                         className="px-5 py-2 ml-2 bg-primary/20 text-primary border border-primary/40 rounded hover:bg-primary/30 transition-all font-mono shadow-[0_0_15px_rgba(0,247,255,0.15)] flex items-center"
                       >
                           Proceed to Export <ArrowRight size={16} className="ml-2"/>
                       </button>
                   </div>
                   
                   {pushStatus === 'success' && <p className="text-green-400 text-xs mt-3 font-mono">Successfully delivered to external PM Jira Ticket!</p>}
                   {pushStatus === 'error' && <p className="text-red-400 text-xs mt-3 font-mono">Failed to push (Backend or Auth Error)</p>}
                   
                   {confluenceStatus === 'success' && <p className="text-blue-400 text-xs mt-3 font-mono">Successfully published as a Confluence Page!</p>}
                   {confluenceStatus === 'error' && <p className="text-red-400 text-xs mt-3 font-mono">Failed to publish to Confluence</p>}
               </div>
             </div>
        )}
     </div>
  );
}
