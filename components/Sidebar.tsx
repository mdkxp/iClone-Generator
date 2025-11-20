
import React from 'react';
import { Smartphone, Watch, Laptop, Cpu, ChevronRight, Tablet, RefreshCw, Download, Sparkles } from 'lucide-react';
import { PRESETS, DeviceTemplate, OSType } from '../types';

interface SidebarProps {
  selectedTemplate: DeviceTemplate | null;
  onSelectTemplate: (template: DeviceTemplate) => void;
  isGenerating: boolean;
  onGenerateNew: () => void;
  onDownload: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
    selectedTemplate, 
    onSelectTemplate, 
    isGenerating,
    onGenerateNew,
    onDownload
}) => {

  const getIcon = (os: OSType) => {
    switch (os) {
      case OSType.iOS: return <Smartphone className="w-4 h-4" />;
      case OSType.iPadOS: return <Tablet className="w-4 h-4" />;
      case OSType.watchOS: return <Watch className="w-4 h-4" />;
      case OSType.macOS: return <Laptop className="w-4 h-4" />;
      default: return <Cpu className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-72 h-full p-4 relative z-40 flex flex-col gap-4">
        
      {/* Branding */}
      <div className="px-2 py-2 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
             <Cpu className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">iClone<span className="text-indigo-500">.AI</span></h1>
      </div>

      {/* Navigation Panel */}
      <div className="flex-1 bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/5 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
          
          <div className="p-4 pb-2">
             <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Presets</h2>
          </div>

          <div className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
            {PRESETS.map((preset) => {
                const isSelected = selectedTemplate?.id === preset.id;
                return (
                <button
                    key={preset.id}
                    onClick={() => !isGenerating && onSelectTemplate(preset)}
                    disabled={isGenerating}
                    className={`w-full group relative flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                    ${isSelected 
                        ? 'bg-white/10 shadow-inner' 
                        : 'hover:bg-white/5'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                >
                    <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-indigo-500 text-white' : 'bg-[#1a1a1a] text-slate-400 group-hover:text-white'}`}>
                        {getIcon(preset.osType)}
                    </div>
                    
                    <div className="flex-1 text-left">
                        <h3 className={`text-sm font-medium leading-none mb-1.5 ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                            {preset.title}
                        </h3>
                        <p className="text-[10px] text-slate-500 line-clamp-1">
                            {preset.description}
                        </p>
                    </div>

                    {isSelected && <ChevronRight className="w-3 h-3 text-white/50" />}
                </button>
                );
            })}
          </div>

          {/* Action Panel (Only visible if template selected) */}
          {selectedTemplate && (
            <div className="p-4 border-t border-white/5 bg-black/20 space-y-3">
                 <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Actions</div>
                 
                 <button 
                    onClick={onGenerateNew}
                    disabled={isGenerating}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white rounded-xl transition-all shadow-lg shadow-indigo-500/20 text-sm font-medium disabled:opacity-50"
                 >
                    {isGenerating ? (
                         <Sparkles className="w-4 h-4 animate-spin" />
                    ) : (
                        <RefreshCw className="w-4 h-4" />
                    )}
                    <span>Generate Variant</span>
                 </button>

                 <button 
                    onClick={onDownload}
                    disabled={isGenerating}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1a1a1a] hover:bg-[#252525] border border-white/5 text-slate-200 rounded-xl transition-all text-sm font-medium"
                 >
                    <Download className="w-4 h-4" />
                    <span>Export PNG</span>
                 </button>
            </div>
          )}

          {/* Bottom Info */}
          {!selectedTemplate && (
            <div className="p-4 border-t border-white/5 bg-black/20">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-400">Engine Online</span>
                </div>
            </div>
          )}
      </div>
    </div>
  );
};
