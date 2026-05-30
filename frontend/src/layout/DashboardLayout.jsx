import React, { useState, useEffect } from 'react';
import { Menu, Bell, User, Cpu, FileText, Settings, Rocket, Activity, Sun, Moon, Database } from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLight, setIsLight] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Impressive extra: Pulsing agent diagnostic values
  const [sysLoad, setSysLoad] = useState(14);
  useEffect(() => {
     const int = setInterval(() => {
         setSysLoad(Math.floor(Math.random() * 20) + 12);
     }, 3000);
     return () => clearInterval(int);
  }, []);

  const toggleTheme = () => {
     setIsLight(!isLight);
     if (!isLight) {
         document.documentElement.style.filter = "invert(0.9) hue-rotate(180deg) saturate(1.5)";
         document.documentElement.style.background = "#fff";
     } else {
         document.documentElement.style.filter = "none";
         document.documentElement.style.background = "#0a0a0f";
     }
  };

  return (
    <div className="flex h-screen bg-background text-textMain overflow-hidden font-sans">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col relative overflow-hidden transition-all duration-300">
        
        {/* Top Navbar */}
        <header className="h-16 lg:h-20 bg-background/80 backdrop-blur-lg border-b border-borderDim flex items-center justify-between px-4 lg:px-8 z-30 sticky top-0">
          <div className="flex items-center">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 mr-4 hover:bg-white/5 rounded-md transition-all cursor-pointer"
            >
              <div className="w-5 h-0.5 bg-textMuted rounded-full" />
              <div className="w-5 h-0.5 bg-textMuted rounded-full" />
              <div className="w-5 h-0.5 bg-textMuted rounded-full" />
            </button>
            <h1 className="text-white font-medium text-lg tracking-wide flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-accent mr-2 shadow-[0_0_8px_#9d00ff] animate-pulse" />
              A.N.T <span className="text-textMuted font-normal ml-2 hidden sm:inline">| Agentic Neural Tester</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3 lg:gap-5">
            {/* Impressive Feature: Agent System Diagnostic HUD */}
             <div className="hidden lg:flex items-center gap-4 text-xs font-mono mr-2 text-primary/70 bg-primary/5 px-4 py-2 rounded-full border border-primary/20 shadow-[inset_0_0_15px_rgba(0,247,255,0.05)] transition-all">
               <Activity size={14} className="animate-pulse text-accent" />
               <span>CPU: {sysLoad}%</span>
               <span className="text-primary/30">|</span>
               <Database size={12} className="text-green-400" />
               <span className="text-green-500">SYNCED</span>
             </div>

            <button onClick={toggleTheme} title="Toggle Light/Dark Theme" className="w-10 h-10 rounded-full border border-borderDim flex items-center justify-center text-textMuted hover:text-white hover:bg-surface transition-colors shadow-sm">
              {isLight ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button className="w-10 h-10 rounded-full border border-borderDim flex items-center justify-center text-textMuted hover:text-white hover:bg-surface transition-colors relative">
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_#00f7ff]" />
              <Bell size={18} />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent p-[2px] cursor-pointer shadow-[0_0_15px_rgba(157,0,255,0.2)]">
               <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                 <User size={18} className="text-white" />
               </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative custom-scrollbar">
           {/* Ambient subtle light glow in background */}
           <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary filter blur-[150px] opacity-[0.03] select-none pointer-events-none rounded-full animate-pulse z-0" />
           <div className="relative z-10 w-full h-full">
              <Outlet />
           </div>
        </main>
      </div>
    </div>
  );
}
