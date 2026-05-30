import React, { useState } from 'react';
import SettingsMode from './SettingsMode';
import FetchIssuesMode from './FetchIssuesMode';
import ReviewMode from './ReviewMode';
import ExportMode from './ExportMode';

export default function WizardMode() {
  const [currentStep, setCurrentStep] = useState(0);
  const [fetchedStory, setFetchedStory] = useState(null);
  const [contextPayload, setContextPayload] = useState('');
  const [testPlan, setTestPlan] = useState('');
  
  const steps = ['Setup', 'Fetch Issues', 'Review', 'Export'];

  const renderStepContent = () => {
    switch(currentStep) {
      case 0:
        return (
          <div className="bg-background/50 rounded-2xl p-6 lg:p-8 border border-borderDim animate-in fade-in">
            <h3 className="text-xl font-medium text-white mb-6">Phase 1: Validate Sources</h3>
            <SettingsMode />
            <div className="flex justify-end mt-8 border-t border-borderDim/50 pt-6">
              <button 
                 onClick={() => setCurrentStep(1)}
                 className="px-6 py-2.5 bg-primary/20 text-primary border border-primary/40 rounded-md hover:bg-primary/30 transition-all shadow-[0_0_15px_rgba(0,247,255,0.2)] font-mono text-sm uppercase tracking-wider"
              >
                Continue to Fetch Requirement
              </button>
            </div>
          </div>
        );
      case 1:
        return <FetchIssuesMode onNext={() => setCurrentStep(2)} setFetchedStory={setFetchedStory} setContextPayload={setContextPayload} />;
      case 2:
        return <ReviewMode story={fetchedStory} contextPayload={contextPayload} onNext={() => setCurrentStep(3)} testPlan={testPlan} setTestPlan={setTestPlan} />;
      case 3:
        return <ExportMode story={fetchedStory} testPlan={testPlan} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white tracking-tight">Generate Test Plan</h2>
          <p className="text-sm text-textMuted mt-1">Extract requirements through the B.L.A.S.T generative protocol.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {steps.map((step, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;
          return (
            <div 
              key={idx} 
              onClick={() => { if(isPast || testPlan) setCurrentStep(idx) }}
              className={`bg-surface border border-borderDim rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden transition-all ${isPast || testPlan ? 'cursor-pointer hover:border-primary/50' : 'opacity-70'}`}
            >
              <div className="absolute inset-0 bg-primary opacity-0 hover:opacity-5 transition-opacity" />
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs mb-2 transition-all ${isActive ? 'bg-primary text-background shadow-[0_0_10px_#00f7ff]' : isPast ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-background text-textMuted border border-borderDim'}`}>
                {idx + 1}
              </div>
              <span className={`text-xs font-semibold tracking-wide ${isActive ? 'text-primary uppercase glow-text' : 'text-textMuted uppercase'}`}>{step}</span>
            </div>
          )
        })}
      </div>

      {renderStepContent()}
    </div>
  );
}
