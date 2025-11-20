
import React, { useState, useCallback, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import { Sidebar } from './components/Sidebar';
import { Workspace } from './components/Workspace';
import { AnalyzedData, DeviceTemplate } from './types';
import { generateClones } from './services/geminiService';
import toast from 'react-hot-toast';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<DeviceTemplate | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [clones, setClones] = useState<AnalyzedData[]>([]);
  const cloneRef = useRef<HTMLDivElement>(null);

  const handleTemplateSelect = useCallback((template: DeviceTemplate) => {
    setSelectedTemplate(template);
    // Optimization: Render immediately using the preset data (Instant)
    setClones([template]); 
    setIsGenerating(false);
  }, []);

  const handleGenerateNew = useCallback(async () => {
    if (!selectedTemplate) return;
    
    // Start "loading" state (even if it's 1ms, good for UI consistency)
    setIsGenerating(true);

    try {
        // Use local algorithmic generation (INSTANT)
        const newClones = await generateClones(selectedTemplate, 1);
        setClones(newClones);
        toast.success('New variant generated', { 
          icon: '🔄',
          style: { background: 'rgba(30, 41, 59, 0.9)', color: '#fff', fontSize: '12px' } 
        });
    } catch (error) {
        console.error("Generation failed", error);
        toast.error("Generation failed");
    } finally {
        setIsGenerating(false);
    }
  }, [selectedTemplate]);

  const handleDownload = useCallback(async () => {
    if (!cloneRef.current) return;
    
    try {
      const element = cloneRef.current;
      const toastId = toast.loading('Rendering high-res image...');
      
      // Small delay to allow toast to render
      setTimeout(async () => {
          try {
            const dataUrl = await htmlToImage.toPng(element, { 
                quality: 1.0, 
                pixelRatio: 3,
                backgroundColor: 'transparent'
            });
            
            const link = document.createElement('a');
            link.download = `iclone-${selectedTemplate?.id || 'device'}-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
            toast.dismiss(toastId);
            toast.success('Export complete', { 
                icon: '✨',
                style: { background: 'rgba(30, 41, 59, 0.9)', color: '#fff', fontSize: '12px' } 
            });
          } catch (innerErr) {
             toast.dismiss(toastId);
             toast.error('Export failed');
          }
      }, 100);
      
    } catch (err) {
      console.error(err);
      toast.error('Export failed');
    }
  }, [selectedTemplate]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#050505] text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-200">
      <Toaster position="bottom-center" toastOptions={{
        style: {
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '13px',
            borderRadius: '10px'
        }
      }} />
      
      {/* Sidebar is now a layer on the left */}
      <Sidebar 
        selectedTemplate={selectedTemplate}
        onSelectTemplate={handleTemplateSelect}
        isGenerating={isGenerating}
        onGenerateNew={handleGenerateNew}
        onDownload={handleDownload}
      />
      
      {/* Workspace takes the remaining space but feels expansive */}
      <Workspace 
        ref={cloneRef}
        clones={clones} 
        isGenerating={isGenerating}
        hasTemplate={!!selectedTemplate}
      />
    </div>
  );
};

export default App;
