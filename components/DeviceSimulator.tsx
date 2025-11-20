
import React, { useEffect, useRef, useState } from 'react';
import { AnalyzedData, OSType } from '../types';
import { ChevronRight, Wifi, Bluetooth, Plane, Battery, Box, Settings, LayoutGrid, Monitor, Accessibility, Search, Laptop, Globe, Command, HardDrive, Cpu } from 'lucide-react';
import JsBarcode from 'jsbarcode';

// --- Configuration ---

// Geometry adjusted for the Apple Watch Ultra / Series style image provided
const WATCH_GEOMETRY = {
  top: '21%',    
  left: '12%',   
  width: '71%',    
  height: '58%',   
  borderRadius: '38px' 
};

// --- Sub-components ---

const Barcode = ({ value }: { value: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && value) {
      try {
        JsBarcode(canvasRef.current, value, {
          format: "CODE128",
          displayValue: false,
          background: "#ffffff",
          lineColor: "#000000",
          height: 60,
          width: 1.8,
          margin: 0,
        });
      } catch (e) {
        console.warn("Barcode generation error", e);
      }
    }
  }, [value]);

  return <canvas ref={canvasRef} className="w-full max-w-[300px] h-[50px] mix-blend-multiply" />;
};

const IPadFrame = ({ children }: { children?: React.ReactNode }) => {
    // Landscape iPad (Custom height 800px)
    const width = 1366;
    const height = 800;

    return (
      <div className="relative mx-auto select-none">
        
        {/* Top Button (Volume/Power in Landscape) */}
        <div className="absolute -top-[2px] right-24 w-16 h-[3px] bg-[#555] rounded-b-sm z-0 shadow-sm"></div>

        {/* Chassis */}
        <div 
            style={{ width, height }}
            className="bg-gradient-to-br from-[#d1d5db] via-[#e5e7eb] to-[#9ca3af]
                       rounded-[32px] p-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)]
                       relative z-10 ring-1 ring-white/40"
        >
            {/* Bezel */}
            <div className="w-full h-full bg-black rounded-[29px] p-[14px]
                            relative overflow-hidden shadow-[inset_0_0_4px_rgba(0,0,0,0.8)]">

                {/* Screen */}
                <div className="w-full h-full bg-[#F2F2F7] rounded-[20px]
                                overflow-hidden relative z-0 font-sans text-black flex">
                    {children}
                </div>

                {/* Camera (Landscape Top Center) */}
                <div className="absolute top-[14px] left-1/2 transform -translate-x-1/2 
                                w-4 h-4 rounded-full bg-[#1a1a1a] opacity-60 shadow-inner">
                </div>

                {/* Home bar */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2
                                w-[240px] h-[5px] bg-black/25 rounded-full pointer-events-none z-50"></div>
            </div>
        </div>

      </div>
    );
};

const PhoneFrame = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="relative mx-auto select-none">
      <div className="absolute top-32 -left-[3px] w-[3px] h-8 bg-gray-600/80 rounded-l-sm shadow-sm"></div>
      <div className="absolute top-48 -left-[3px] w-[3px] h-16 bg-gray-600/80 rounded-l-sm shadow-sm"></div>
      <div className="absolute top-68 -left-[3px] w-[3px] h-16 bg-gray-600/80 rounded-l-sm shadow-sm"></div>
      <div className="absolute top-48 -right-[3px] w-[3px] h-24 bg-gray-600/80 rounded-r-sm shadow-sm"></div>

      <div className="w-[440px] h-[900px] bg-gradient-to-br from-[#d4d4d8] via-[#e4e4e7] to-[#d4d4d8] rounded-[60px] p-[14px] shadow-[0_0_0_1px_#a1a1aa,0_20px_50px_-12px_rgba(0,0,0,0.5)] relative z-10 ring-1 ring-white/50">
         <div className="w-full h-full bg-black rounded-[48px] p-[12px] relative overflow-hidden shadow-[inset_0_0_4px_rgba(0,0,0,0.5)]">
             <div className="w-full h-full bg-white rounded-[38px] overflow-hidden relative z-0">
                {children}
             </div>
             <div className="absolute top-[22px] left-1/2 transform -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-full z-50 flex justify-between items-center px-4 pointer-events-none shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-[#1a1a1a]/60 blur-[0.5px]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#0f0f0f]/80"></div>
             </div>
         </div>
      </div>
    </div>
  );
};

const RealWatchFrame = ({ children }: { children?: React.ReactNode }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-[450px] h-[600px] flex items-center justify-center mx-auto select-none">
      {!imgError ? (
        <img 
          src="/watch.png" 
          alt="Apple Watch Frame" 
          className="absolute inset-0 w-full h-full object-contain z-0 pointer-events-none drop-shadow-2xl"
          onError={(e) => {
             e.currentTarget.src = "https://pngimg.com/uploads/apple_watch/small/apple_watch_PNG14.png"; 
             e.currentTarget.onerror = () => setImgError(true);
          }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 rounded-3xl border-2 border-dashed border-gray-600 text-gray-400 p-8 text-center">
           <div>
             <p className="font-bold mb-2">Image Missing</p>
             <p className="text-sm">Place your image as <code>/public/watch.png</code></p>
           </div>
        </div>
      )}
      
      <div 
        className="absolute z-10 bg-black overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,1)]" 
        style={{
           top: WATCH_GEOMETRY.top,
           left: WATCH_GEOMETRY.left,
           width: WATCH_GEOMETRY.width,
           height: WATCH_GEOMETRY.height,
           borderRadius: WATCH_GEOMETRY.borderRadius,
           transform: 'translateZ(0)'
        }}
      >
         <div className="absolute top-0 left-0 right-0 h-[40%] bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-50 rounded-t-[38px]"></div>
         {children}
      </div>
    </div>
  );
};

const MacBookFrame = ({ children }: { children?: React.ReactNode }) => {
    return (
      <div className="relative mx-auto select-none flex justify-center">
         <div className="w-[1100px] h-[700px] bg-[#0d0d0d] rounded-[24px] p-[12px] ring-1 ring-white/20 shadow-2xl relative">
            {/* Screen Bezel */}
            <div className="w-full h-full bg-black rounded-[12px] overflow-hidden relative border border-white/5">
                 {/* Notch */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] h-[28px] bg-black rounded-b-xl z-50 flex justify-center items-center">
                    <div className="w-2 h-2 bg-[#1a1a1a] rounded-full"></div>
                 </div>
                 {children}
            </div>
            {/* Logo */}
            <div className="absolute bottom-[18px] left-1/2 -translate-x-1/2 text-[#333] text-[10px] font-medium tracking-widest opacity-50">MacBook Pro</div>
         </div>
      </div>
    );
};

// --- Renderers ---

const IOSRenderer = (data: AnalyzedData) => {
    const eid = data.fields.find(f => f.label === 'EID')?.value || '';
    const imei = data.fields.find(f => f.label === 'IMEI')?.value || '';
    const imei2 = data.fields.find(f => f.label === 'IMEI2')?.value || '';
    const meid = data.fields.find(f => f.label === 'MEID')?.value || '';

    return (
      <PhoneFrame>
        <div className="w-full h-full bg-white font-sans text-black relative overflow-hidden select-none flex flex-col items-center pt-20">
            <div className="w-full px-8 flex flex-col items-center gap-10 mt-4">
                {eid && (
                    <div className="flex flex-col items-center gap-1 w-full">
                        <div className="text-[17px] text-black font-normal">EID</div>
                        <div className="text-[17px] text-black font-normal tracking-tight mb-1 text-center break-all leading-tight px-4">
                            {eid}
                        </div>
                        <Barcode value={eid} />
                    </div>
                )}
                {imei && (
                    <div className="flex flex-col items-center gap-1 w-full">
                        <div className="text-[17px] text-black font-normal mb-1">
                            IMEI {imei}
                        </div>
                        <Barcode value={imei} />
                    </div>
                )}
                {imei2 && (
                    <div className="flex flex-col items-center gap-1 w-full">
                        <div className="text-[17px] text-black font-normal mb-1">
                            IMEI2 {imei2}
                        </div>
                        <Barcode value={imei2} />
                    </div>
                )}
                 {meid && (
                    <div className="flex flex-col items-center gap-1 w-full">
                        <div className="text-[17px] text-black font-normal mb-1">
                            MEID {meid}
                        </div>
                        <Barcode value={meid} />
                    </div>
                )}
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full z-20 mb-2"></div>
        </div>
      </PhoneFrame>
    );
};

const IPadOSRenderer = (data: AnalyzedData) => {
    // Map data fields dynamically
    const getValue = (key: string, def: string) => data.fields.find(f => f.label === key)?.value || def;

    const name = getValue('Name', 'iPad');
    const modelName = getValue('Model Name', 'iPad Pro 13-inch (M4)');
    const modelNum = getValue('Model Number', 'MVX33LL/A');
    const serial = getValue('Serial Number', 'H4K5L6M7N8');
    const version = getValue('iPadOS Version', '18.1.1');
    
    const songs = getValue('Songs', '0');
    const videos = getValue('Videos', '124');
    const photos = getValue('Photos', '3,240');
    const apps = getValue('Applications', '64');
    const capacity = getValue('Capacity', '512 GB');
    const available = getValue('Available', '410.5 GB');
    
    const carrier = getValue('Carrier', 'Verizon 58.0');
    const cellNum = getValue('Cellular Data Number', 'Unknown');

    // Icons and styles
    const SettingsIcon = ({ color, icon: Icon, size=18 }: { color: string, icon: any, size?: number }) => (
        <div className={`w-[30px] h-[30px] rounded-[7px] flex items-center justify-center ${color} text-white shadow-sm`}>
            <Icon size={size} fill="currentColor" strokeWidth={2} className="text-white" />
        </div>
    );

    const SidebarRow = ({ label, icon, color, active, toggle }: { label: string, icon: any, color: string, active?: boolean, toggle?: boolean }) => (
        <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] cursor-default ${active ? 'bg-[#007AFF]/10 text-[#007AFF]' : 'active:bg-[#d1d1d6]/50 transition-colors'}`}>
            <SettingsIcon color={color} icon={icon} />
            <span className={`text-[17px] font-normal flex-1 leading-none tracking-tight ${active ? 'text-[#007AFF] font-medium' : 'text-black'}`}>{label}</span>
            
            {label === 'Wi-Fi' && <span className="text-[17px] text-[#8e8e93] mr-1">HomeWifi</span>}
            {label === 'Bluetooth' && <span className="text-[17px] text-[#8e8e93] mr-1">On</span>}
            {label === 'Cellular Data' && <span className="text-[17px] text-[#8e8e93] mr-1">Off</span>}
            
            {toggle && (
                <div className="w-[51px] h-[31px] bg-white rounded-full p-[2px] border border-[#e5e5e5] shadow-sm flex items-center">
                    <div className="w-[27px] h-[27px] bg-white rounded-full shadow-md border border-black/5"></div>
                </div>
            )}
            {label === 'VPN' && <span className="text-[17px] text-[#8e8e93]">Not Connected</span>}
        </div>
    );

    const ContentRow = ({ label, value, hasArrow, isLast }: { label: string, value: string, hasArrow?: boolean, isLast?: boolean }) => (
        <div className={`flex justify-between items-center py-3 pr-4 ml-4 ${!isLast ? 'border-b border-[#c6c6c8]/60' : ''}`}>
            <span className="text-[17px] text-black font-normal">{label}</span>
            <div className="flex items-center gap-2">
                <span className={`text-[17px] ${label === 'Name' || label.includes('Version') ? 'text-[#8e8e93]' : 'text-[#8e8e93]'} font-normal`}>
                    {value}
                </span>
                {hasArrow && <ChevronRight className="w-[18px] h-[18px] text-[#c7c7cc]" strokeWidth={2.5} />}
            </div>
        </div>
    );

    return (
      <IPadFrame>
        {/* LEFT SIDEBAR - Fixed Width (Split View) */}
        <div style={{ width: '320px' }} className="bg-[#F2F2F7] h-full border-r border-[#d1d1d6] flex flex-col shrink-0 overflow-hidden">
            
            {/* Sidebar Header */}
            <div className="h-[64px] flex items-end px-4 pb-3 shrink-0">
                 <div className="flex items-center gap-2 w-full">
                    <h1 className="text-[30px] font-bold text-black tracking-tight flex-1">Settings</h1>
                 </div>
            </div>
            
            {/* Search Bar */}
            <div className="px-4 pb-4 shrink-0">
                <div className="h-[36px] bg-[#e3e3e8] rounded-[10px] flex items-center px-3 gap-2">
                    <Search className="w-4 h-4 text-[#8e8e93]" />
                    <span className="text-[17px] text-[#8e8e93]">Search</span>
                </div>
            </div>

            {/* Profile Card */}
            <div className="px-4 mb-6 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-[60px] h-[60px] rounded-full bg-[#8e8e93] flex items-center justify-center text-white text-xl font-medium shadow-sm">
                        JD
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[19px] font-normal text-black leading-tight">John Doe</span>
                        <span className="text-[14px] text-black/60">Apple ID, iCloud+, Media & Purchases</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-10 space-y-6 custom-scrollbar-hide">
                 {/* Group 1 */}
                 <div className="bg-white rounded-[10px] overflow-hidden">
                     <SidebarRow icon={Plane} color="bg-[#ff9500]" label="Airplane Mode" toggle />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Wifi} color="bg-[#007aff]" label="Wi-Fi" />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Bluetooth} color="bg-[#007aff]" label="Bluetooth" />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Battery} color="bg-[#34c759]" label="Cellular Data" />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Box} color="bg-[#007aff]" label="VPN" />
                 </div>

                 {/* Group 2 */}
                 <div className="bg-white rounded-[10px] overflow-hidden">
                     <SidebarRow icon={Settings} color="bg-[#8e8e93]" label="General" active />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Accessibility} color="bg-[#007aff]" label="Accessibility" />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={Monitor} color="bg-[#007aff]" label="Display & Brightness" />
                     <div className="ml-[54px] h-[0.5px] bg-[#c6c6c8]"></div>
                     <SidebarRow icon={LayoutGrid} color="bg-[#007aff]" label="Home Screen & App Library" />
                 </div>
            </div>
        </div>

        {/* RIGHT CONTENT - Flex Grow */}
        <div className="flex-1 bg-[#F2F2F7] flex flex-col relative overflow-hidden">
            {/* Nav Bar */}
            <div className="h-[54px] flex items-end justify-between px-4 pb-3 bg-[#F2F2F7]/90 backdrop-blur-xl sticky top-0 z-20">
                <div className="flex items-center text-[#007aff] text-[17px] active:opacity-50 cursor-pointer gap-1">
                    <ChevronRight className="w-[24px] h-[24px] rotate-180 -ml-1" strokeWidth={2.5}/>
                    <span className="font-normal">General</span>
                </div>
                <div className="font-semibold text-[17px] text-black translate-y-[-2px]">About</div>
                <div className="w-16"></div>
            </div>

            <div className="px-6 pt-2 flex-1 overflow-y-auto pb-6">
                
                {/* Group 1 */}
                <div className="bg-white rounded-[10px] overflow-hidden mb-6 shadow-sm">
                    <ContentRow label="Name" value={name} hasArrow />
                    <ContentRow label="iPadOS Version" value={version} hasArrow />
                    <ContentRow label="Model Name" value={modelName} />
                    <ContentRow label="Model Number" value={modelNum} />
                    <ContentRow label="Serial Number" value={serial} isLast />
                </div>

                {/* Group 2 - Stats */}
                <div className="bg-white rounded-[10px] overflow-hidden mb-6 shadow-sm">
                    <ContentRow label="Songs" value={songs} />
                    <ContentRow label="Videos" value={videos} />
                    <ContentRow label="Photos" value={photos} />
                    <ContentRow label="Applications" value={apps} />
                    <ContentRow label="Capacity" value={capacity} />
                    <ContentRow label="Available" value={available} isLast />
                </div>

                {/* Group 3 - Connectivity */}
                 <div className="bg-white rounded-[10px] overflow-hidden mb-8 shadow-sm">
                    <ContentRow label="Carrier" value={carrier} />
                    <ContentRow label="Cellular Data Number" value={cellNum} isLast />
                 </div>
                 
                 <div className="text-center text-[#8e8e93] text-[13px] mt-4">
                    Copying and reproduction of this interface is for<br/>testing purposes only.
                 </div>

            </div>
        </div>
      </IPadFrame>
    );
};

const WatchOSRenderer = (data: AnalyzedData) => {
    const getValue = (key: string, def: string) => data.fields.find(f => f.label === key)?.value || def;
    
    const name = getValue('Name', 'Apple Watch');
    const version = getValue('Version', '10.3 (21S644)');
    const model = getValue('Model', 'A2684');
    const serial = getValue('Serial Number', 'G6H7J8K9L0');
    const capacity = getValue('Capacity', '64 GB');

    const WatchRow = ({ label, value, isLast }: { label: string, value: string, isLast?: boolean }) => (
        <div className={`flex flex-col py-2 ${!isLast ? 'border-b border-white/15' : ''}`}>
            <span className="text-[15px] font-normal text-white mb-0.5">{label}</span>
            <span className="text-[14px] text-[#98989d] font-normal">{value}</span>
        </div>
    );

    return (
      <RealWatchFrame>
        <div className="w-full h-full bg-black font-sans text-white flex flex-col relative select-none pt-[24px] px-1">
             
             {/* Status Bar */}
             <div className="h-6 flex justify-between items-end px-5 pb-0.5 text-[#98989d] text-[13px] font-medium z-20">
                <span>10:09</span>
             </div>

             {/* Navigation Header */}
             <div className="px-2 pt-1 pb-2 flex items-center gap-1 z-20">
                <div className="flex items-center text-[#007AFF] active:opacity-50">
                     <ChevronRight className="w-[16px] h-[16px] rotate-180" strokeWidth={3} />
                     <span className="text-[16px] font-medium leading-none pb-[1px]">General</span>
                </div>
             </div>

             {/* Main Title */}
             <div className="px-4 mb-3 z-20">
                 <h1 className="text-[19px] font-semibold">About</h1>
             </div>

             <div className="flex-1 overflow-y-auto px-3 pb-10 z-20 mask-image-gradient">
                 <div className="bg-[#1c1c1e] rounded-[10px] px-3 py-1 mb-4">
                    <WatchRow label="Name" value={name} />
                    <WatchRow label="Version" value={version} />
                    <WatchRow label="Model" value={model} />
                    <WatchRow label="Serial Number" value={serial} />
                    <WatchRow label="Capacity" value={capacity} isLast />
                 </div>
             </div>
        </div>
      </RealWatchFrame>
    );
};

const MacOSRenderer = (data: AnalyzedData) => {
    const getValue = (key: string, def: string) => data.fields.find(f => f.label === key)?.value || def;
    
    const chip = getValue('Chip', 'Apple M3 Max');
    const memory = getValue('Memory', '36 GB');
    const serial = getValue('Serial Number', 'V7K9L2M4N5');
    const os = getValue('macOS', 'Sonoma 14.4');
    const startup = getValue('Startup Disk', 'Macintosh HD');
    const modelTitle = "MacBook Pro"; // Using generic title to match style, or could use data.title

    return (
        <MacBookFrame>
            {/* Desktop Wallpaper (Abstract Mesh Gradient) */}
            <div className="w-full h-full bg-cover bg-center flex items-center justify-center relative overflow-hidden font-sans select-none"
                 style={{ 
                     background: 'radial-gradient(circle at 0% 0%, #0ea5e9 0%, transparent 50%), radial-gradient(circle at 100% 100%, #d946ef 0%, transparent 50%), radial-gradient(circle at 50% 50%, #4338ca 0%, #1e1b4b 100%)',
                 }}>
                 
                 {/* Menu Bar (Top) */}
                 <div className="absolute top-0 left-0 right-0 h-[28px] bg-white/20 backdrop-blur-xl flex items-center px-5 justify-between text-white text-[13px] font-medium z-40 shadow-sm">
                    <div className="flex items-center gap-5 opacity-90">
                        <div className="text-[17px] pb-1"></div>
                        <span className="font-semibold">Finder</span>
                        <span>File</span>
                        <span>Edit</span>
                        <span>View</span>
                        <span>Go</span>
                        <span>Window</span>
                        <span>Help</span>
                    </div>
                    <div className="flex items-center gap-4 opacity-90">
                        <Wifi className="w-4 h-4" strokeWidth={2} />
                        <Search className="w-3.5 h-3.5" strokeWidth={2.5} />
                        <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                        </div>
                        <span>Tue Jan 9  9:41 AM</span>
                    </div>
                 </div>

                {/* About This Mac Window */}
                <div className="bg-[#f2f2f2] w-[320px] rounded-[16px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] p-6 flex flex-col items-center text-center ring-1 ring-black/5 relative z-10 border border-white/50">
                     
                     {/* Window Controls (Traffic Lights) */}
                     <div className="w-full flex justify-start gap-2 mb-2">
                         <div className="w-[11px] h-[11px] rounded-full bg-[#FF5F57] border border-[#E0443E]"></div>
                         <div className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E] border border-[#D89E24]"></div>
                         <div className="w-[11px] h-[11px] rounded-full bg-[#28C840] border border-[#1AAB29]"></div>
                     </div>

                     {/* Laptop Icon */}
                     <div className="mt-2 mb-3">
                         {/* Simple Laptop Vector Representation */}
                         <Laptop className="w-[72px] h-[72px] text-[#86868b] fill-[#e5e5e5] stroke-1" />
                     </div>

                     {/* Title */}
                     <h1 className="text-[22px] font-bold text-black tracking-tight mb-0.5">{modelTitle}</h1>
                     <p className="text-[11px] text-[#86868b] font-medium mb-5">14-inch, Nov 2023</p>

                     {/* Specs Grid */}
                     <div className="grid grid-cols-[min-content_auto] gap-x-4 gap-y-1.5 w-full text-[11px] px-1 mb-6">
                         <div className="text-right font-semibold text-[#86868b] whitespace-nowrap">Chip</div>
                         <div className="text-left font-medium text-[#1d1d1f]">{chip}</div>

                         <div className="text-right font-semibold text-[#86868b] whitespace-nowrap">Memory</div>
                         <div className="text-left font-medium text-[#1d1d1f]">{memory}</div>

                         <div className="text-right font-semibold text-[#86868b] whitespace-nowrap">Startup Disk</div>
                         <div className="text-left font-medium text-[#1d1d1f]">{startup}</div>

                         <div className="text-right font-semibold text-[#86868b] whitespace-nowrap">Serial Number</div>
                         <div className="text-left font-medium text-[#1d1d1f]">{serial}</div>

                         <div className="text-right font-semibold text-[#86868b] whitespace-nowrap">macOS</div>
                         <div className="text-left font-medium text-[#1d1d1f]">{os}</div>
                     </div>

                     {/* Action Button */}
                     <button className="bg-white border border-[#d1d1d6] rounded-[6px] px-3 py-1 text-[12px] font-medium text-[#1d1d1f] shadow-sm active:bg-gray-50 mb-4 hover:border-[#b1b1b6]">
                         More Info...
                     </button>
                     
                     {/* Footer Links */}
                     <div className="text-[9px] text-[#86868b] leading-tight">
                        <span className="cursor-pointer hover:text-black">Regulatory Certification</span>
                        <div className="mt-1.5">
                            ™ and © 1983-2024 Apple Inc. <br/>
                            All Rights Reserved.
                        </div>
                     </div>
                </div>
            </div>
        </MacBookFrame>
    );
}

export const DeviceSimulator: React.FC<{ data: AnalyzedData }> = ({ data }) => {
  switch (data.osType) {
    case OSType.iOS: return <IOSRenderer {...data} />;
    case OSType.iPadOS: return <IPadOSRenderer {...data} />;
    case OSType.watchOS: return <WatchOSRenderer {...data} />;
    case OSType.macOS: return <MacOSRenderer {...data} />;
    default: return <div className="text-white text-center p-10">Unsupported Device Type</div>;
  }
};
