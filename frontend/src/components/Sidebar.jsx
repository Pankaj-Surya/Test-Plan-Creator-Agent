import React from 'react';
import { NavLink } from 'react-router-dom';
import { Settings, Zap, ChevronLeft, Disc } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ isOpen, setIsOpen }) {
  const navItems = [
    { to: '/wizard', icon: Zap, label: 'Neural Wizard' },
    { to: '/settings', icon: Settings, label: 'Settings & Connections' },
  ];

  return (
    <aside 
      className={clsx(
        "fixed lg:static inset-y-0 left-0 z-30 flex flex-col h-full bg-surface border-r border-borderDim transition-all duration-300 ease-in-out",
        isOpen ? "w-64 translate-x-0" : "w-16 -translate-x-full lg:translate-x-0"
      )}
    >
      <div className={clsx("h-16 flex items-center px-4 border-b border-borderDim shrink-0", isOpen ? "justify-between" : "justify-center")}>
        <div className="flex items-center space-x-3 overflow-hidden">
          <Disc className="text-primary shrink-0" size={24} />
          {isOpen && <span className="font-bold text-textMain tracking-wide whitespace-nowrap">A.N.T. Agent</span>}
        </div>
        <button 
          className="lg:hidden p-1 text-textMuted hover:text-primary"
          onClick={() => setIsOpen(false)}
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => clsx(
              "flex items-center px-3 py-3 rounded-lg transition-all duration-200 group border border-transparent",
              isActive 
                ? "bg-primaryDim text-primary border-primary/30 shadow-[0_0_15px_rgba(0,247,255,0.1)]" 
                : "text-textMuted hover:text-textMain hover:bg-white/5",
              !isOpen && "justify-center"
            )}
            title={!isOpen ? item.label : undefined}
          >
            <item.icon size={20} className={clsx("shrink-0", !isOpen && "mx-auto")} />
            {isOpen && <span className="ml-3 text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-borderDim shrink-0">
        {isOpen ? (
          <div className="bg-black/30 rounded-lg p-3 text-xs font-mono text-textMuted border border-white/5 space-y-2">
            <div className="flex items-center">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_#22c55e]" />
              LLM: Connection OK
            </div>
            <div className="flex items-center">
              <div className="h-1.5 w-1.5 rounded-full bg-accent mr-2 shadow-[0_0_8px_#9d00ff]" />
              Jira: Syncing...
            </div>
          </div>
        ) : (
           <div className="flex flex-col items-center space-y-4">
             <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" title="LLM: OK" />
             <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_#9d00ff]" title="Jira: Syncing" />
           </div>
        )}
      </div>
    </aside>
  );
}
