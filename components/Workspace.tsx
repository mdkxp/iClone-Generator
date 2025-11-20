import React, { forwardRef, useState, useEffect } from 'react';
import { AnalyzedData } from '../types';
import { DeviceSimulator } from './DeviceSimulator';
import { RefreshCw, Sparkles, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface WorkspaceProps {
  clones: AnalyzedData[];
  isGenerating: boolean;
  hasTemplate: boolean;
}

export const Workspace = forwardRef<HTMLDivElement, WorkspaceProps>(({ clones, isGenerating, hasTemplate }, ref) => {
  
  // Helper to generate storage key
  const getStorageKey = (clone: AnalyzedData) => 
     `iclone_zoom_${clone.title.replace(/\s+/g, '-').toLowerCase()}_${clone.osType}`;

  // Initialize zoom from local storage directly to avoid flash on refresh (Lazy State Init)
  const [zoom, setZoom] = useState(() => {
     if (hasTemplate && clones.length > 0) {
        const key = getStorageKey(clones[0]);
        const saved = localStorage.getItem(key);
        return saved ? parseFloat(saved) : 1;
     }
     return 1;
  });

  // Effect: Update zoom when the template changes (Load)
  const currentTitle = hasTemplate && clones.length > 0 ? clones[0].title : null;
  
  useEffect(() => {
      if (hasTemplate && clones.length > 0) {
         const key = getStorageKey(clones[0]);
         const saved = localStorage.getItem(key);
         setZoom(saved ? parseFloat(saved) : 1);
      }
  }, [currentTitle, hasTemplate]); // Only run when title (product) changes

  // Effect: Save zoom to storage whenever it changes by user interaction
  useEffect(() => {
    if (hasTemplate && clones.length > 0) {
        const key = getStorageKey(clones[0]);
        localStorage.setItem(key, zoom.toString());
    }
  }, [zoom, hasTemplate, clones]); // Save on every zoom change

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 2.5));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.5));
  const handleResetZoom = () => setZoom(1);

  // --- Loading State ---
  if (isGenerating) {
    return (
      <div className="flex-1 relative overflow-hidden flex flex-col items-center justify-center bg-[#050505]">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black"></div>
         
         <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-indigo-500/30 blur-xl rounded-full animate-pulse"></div>
                <div className="relative w-24 h-24 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl ring-1 ring-white/20">
                    <Sparkles className="w-10 h-10 text-indigo-400 animate-spin-slow duration-[3s]" />
                </div>
            </div>
            <h2 className="text-3xl font-sans font-bold text-white mb-2 tracking-tight">Synthesizing</h2>
            <div className="flex items-center gap-2 text-indigo-400/60 text-sm font-mono uppercase tracking-widest">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
                Processing Neural Data...
            </div>
         </div>
      </div>
    );
  }

  // --- Empty State ---
  if (!hasTemplate || clones.length === 0) {
    return (
      <div className="flex-1 relative flex flex-col items-center justify-center text-center p-8 bg-[#050505] overflow-hidden">
        {/* Technical Grid Background */}
        <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(#1f2937 1px, transparent 1px)', 
            backgroundSize: '24px 24px',
            opacity: 0.2 
        }}></div>
        
        <div className="relative z-10 max-w-md backdrop-blur-sm bg-black/30 p-8 rounded-3xl border border-white/5 shadow-2xl">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
                 <RefreshCw className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Ready to Simulate</h3>
            <p className="text-slate-400 leading-relaxed">Select a device protocol from the sidebar to initialize the simulation environment.</p>
        </div>
      </div>
    );
  }

  const currentClone = clones[0];

  return (
    <div className="flex-1 relative flex flex-col h-full bg-[#050505] overflow-hidden">
      {/* Technical Background Layer */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#1e1b4b_0%,_transparent_50%)] opacity-30"></div>
          <div className="absolute inset-0" style={{ 
              backgroundImage: 'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              opacity: 0.1
          }}></div>
      </div>

      {/* Header / Status Bar */}
      <div className="absolute top-0 left-0 right-0 h-20 px-8 flex items-center justify-between z-20 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4">
             <div className="flex flex-col">
                <h1 className="text-white font-semibold text-lg tracking-tight flex items-center gap-2">
                    {currentClone.title}
                    <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] uppercase tracking-wide font-bold">
                        Variant A
                    </span>
                </h1>
                <p className="text-slate-500 text-xs font-mono">Generated at {new Date().toLocaleTimeString()}</p>
             </div>
        </div>

        {/* Zoom Controls */}
        <div className="pointer-events-auto bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-1.5 flex items-center gap-1 shadow-xl">
            <button onClick={handleZoomOut} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-300 w-12 text-center select-none">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomIn} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                <ZoomIn className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-white/10 mx-1"></div>
            <button onClick={handleResetZoom} className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-full transition-colors" title="Fit to Screen">
                <Maximize2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      {/* Main Canvas - Infinite Feel */}
      <div className="flex-1 overflow-hidden relative z-10 flex items-center justify-center">
        <div 
            className="transition-transform duration-500 cubic-bezier(0.25, 0.46, 0.45, 0.94)"
            style={{ 
                transform: `scale(${zoom})`,
                transformOrigin: 'center center'
            }}
        >
            {/* Ref attached here for capture */}
            <div ref={ref} className="p-20"> {/* Padding acts as a safety margin for shadows */}
                <DeviceSimulator data={currentClone} />
            </div>
        </div>
      </div>
    </div>
  );
});