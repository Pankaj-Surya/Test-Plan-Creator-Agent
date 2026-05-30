import React, { useState } from 'react';
import { Search, Loader2, Tag, User, AlertCircle } from 'lucide-react';

export default function FetchIssuesMode({ onNext, setFetchedStory, setContextPayload }) {
  const [ticketId, setTicketId] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [story, setStory] = useState(null);
  const [context, setContext] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFetch = async (e) => {
    e.preventDefault();
    if (!ticketId) return;
    setIsFetching(true);
    setErrorMsg('');
    
    const pm = {
        provider: localStorage.getItem('ant_pm_provider') || 'jira',
        baseUrl: localStorage.getItem('ant_pm_url') || '',
        email: localStorage.getItem('ant_pm_email') || '',
        apiKey: localStorage.getItem('ant_pm_key') || ''
    };

    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/fetch-issue`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ticketId, pm })
        });
        const data = await res.json();
        if (data.success) {
            setStory(data.story);
        } else {
            setErrorMsg(data.error || 'Failed to fetch the issue.');
        }
    } catch (err) {
        setErrorMsg('Backend connection failed. Is the server running?');
    } finally {
        setIsFetching(false);
    }
  };

  const handleProceed = () => {
      setFetchedStory(story);
      setContextPayload(context);
      onNext();
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-surface border border-borderDim rounded-2xl p-6 lg:p-8 relative">
        <h3 className="text-xl font-medium text-white mb-6 flex items-center">
          <span className="w-1.5 h-6 bg-primary rounded-r-md mr-3 shadow-[0_0_8px_#00f7ff]" />
          Fetch Requirement
        </h3>

        {errorMsg && <div className="mb-4 bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded-xl">{errorMsg}</div>}

        <form onSubmit={handleFetch} className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
            <input 
              type="text" 
              placeholder="Enter Jira ID (e.g. VWO-123)"
              className="w-full bg-background border border-borderDim rounded-md pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-primary font-mono uppercase"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
            />
          </div>
          <button type="submit" disabled={!ticketId || isFetching} className="px-6 py-3 bg-primary/10 text-primary border border-primary/30 font-mono text-sm rounded-md hover:bg-primary/20 transition-all flex justify-center items-center shadow-[0_0_15px_rgba(0,247,255,0.15)] disabled:opacity-50">
            {isFetching ? <Loader2 size={18} className="animate-spin" /> : 'FETCH RECORD'}
          </button>
        </form>

        {story && (
          <div className="space-y-6 animate-in slide-in-from-bottom-2">
            <div className="p-5 border border-primary/20 bg-primary/5 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-primary font-mono text-sm mb-1">{story.id}</h4>
                  <h5 className="text-lg text-white font-medium">{story.title}</h5>
                </div>
                <span className="px-2.5 py-1 bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-mono rounded-full flex items-center">
                  <AlertCircle size={12} className="mr-1" /> {story.priority}
                </span>
              </div>
              <div className="text-sm text-textMuted mb-4 whitespace-pre-wrap">{story.description}</div>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-textMuted border-t border-primary/10 pt-4 mt-4">
                <div className="flex items-center"><User size={14} className="mr-1 text-primary/70" /> {story.assignee}</div>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-textMuted mb-2 block uppercase">Additional Context / Test Strategy override</label>
              <textarea 
                className="w-full h-24 bg-background border border-borderDim rounded-md p-3 text-sm text-white focus:outline-none focus:border-accent"
                placeholder="Ex: Specifically test this on mobile viewports..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-4">
              <button onClick={handleProceed} className="px-6 py-2.5 bg-accent/20 text-accent border border-accent/40 rounded-md hover:bg-accent/30 transition-all shadow-[0_0_15px_rgba(157,0,255,0.2)] font-mono text-sm uppercase">
                Proceed to Generative Review
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
