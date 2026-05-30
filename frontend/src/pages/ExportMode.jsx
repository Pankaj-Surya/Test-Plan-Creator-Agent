import React, { useState } from 'react';
import { Download, FileText, CheckCircle } from 'lucide-react';

export default function ExportMode({ story, testPlan }) {
  const [downloaded, setDownloaded] = useState(false);

  const downloadMarkdown = () => {
      const blob = new Blob([testPlan], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${story?.id || 'TestPlan'}_BLAST.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="bg-background/50 rounded-2xl p-6 lg:p-8 border border-borderDim animate-in fade-in space-y-6">
       <h3 className="text-xl font-medium text-white mb-6 flex items-center relative z-10">
         <span className="w-1.5 h-6 bg-green-500 rounded-r-md mr-3 shadow-[0_0_8px_#22c55e]" />
         Export Pipeline
       </h3>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div className="bg-surface border border-borderDim p-6 rounded-xl flex flex-col items-center text-center justify-center space-y-4 hover:border-primary/50 transition-colors">
               <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 shadow-[0_0_20px_rgba(0,247,255,0.15)]">
                   <FileText size={32} />
               </div>
               <h4 className="text-lg text-white font-medium">Markdown Export</h4>
               <p className="text-textMuted text-sm">Download the raw Markdown `.md` file to embed into developer documentation hubs like Confluence or GitHub.</p>
               
               <button onClick={downloadMarkdown} className="mt-4 px-6 py-2 bg-primary text-background font-bold rounded hover:bg-primary/90 transition-colors flex items-center shadow-[0_0_15px_rgba(0,247,255,0.4)]">
                  {downloaded ? <><CheckCircle size={18} className="mr-2" /> Downloaded!</> : <><Download size={18} className="mr-2" /> Download .MD</>}
               </button>
           </div>

           <div className="bg-surface border border-borderDim p-6 rounded-xl flex flex-col items-center text-center justify-center space-y-4 opacity-50 relative pointer-events-none">
               <div className="absolute inset-0 flex items-center justify-center z-10">
                   <span className="px-3 py-1 bg-background border border-borderDim text-textMuted font-mono text-xs rounded uppercase shadow-lg">Coming in v2</span>
               </div>
               <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-2">
                   <Download size={32} />
               </div>
               <h4 className="text-lg text-white font-medium">PDF Print Pipeline</h4>
               <p className="text-textMuted text-sm">Generate a corporate stylized PDF document directly from the Test Plan for executive sign-off.</p>
               
               <button disabled className="mt-4 px-6 py-2 border border-borderDim text-textMuted font-bold rounded flex items-center">
                  <Download size={18} className="mr-2" /> Generate PDF
               </button>
           </div>
       </div>
    </div>
  );
}
