import React, { useState, useRef } from 'react';
import { DesignState, MediaType } from './types';
import Cassette from './components/Cassette';
import CompactDisc from './components/CompactDisc';
import EditorControls from './components/EditorControls';
import { Music4 } from 'lucide-react';
import { INITIAL_DESIGN } from './constants';
import { useDownloadDesign } from './hooks/useDownloadDesign';

const App: React.FC = () => {
  const [design, setDesign] = useState<DesignState>(INITIAL_DESIGN);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleDownload = useDownloadDesign(design, svgRef);

  return (
    <div className="h-[100dvh] bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans overflow-hidden selection:bg-cyan-500/30">

      {/* Preview Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black overflow-hidden">

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse [animation-delay:2s]"></div>
        </div>

        {/* Premium Header */}
        <header className="absolute top-0 left-0 right-0 z-50 p-4 md:p-8 flex justify-between items-center bg-gradient-to-b from-black/40 to-transparent backdrop-blur-[2px]">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative bg-slate-900 p-2.5 rounded-xl border border-white/10 shadow-2xl">
                <Music4 size={24} className="text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white leading-none">
                RETRO<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">TUNE</span>
              </h1>
              <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] leading-normal pt-1">
                Studio Edition
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></div>
              Live Preview
            </div>
          </div>
        </header>

        {/* Main Preview Container */}
        <div className={`w-full transition-all duration-700 ease-out md:hover:scale-[1.02] perspective-1000 ${design.type === MediaType.CASSETTE
            ? 'max-w-[85%] md:max-w-xl lg:max-w-2xl xl:max-w-3xl'
            : 'max-w-[60%] md:max-w-md lg:max-w-lg xl:max-w-xl'
          }`}>
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
            <div className="relative filter drop-shadow-[0_32px_64px_rgba(0,0,0,0.8)]">
              {design.type === MediaType.CASSETTE ? (
                <Cassette ref={svgRef} design={design} />
              ) : (
                <CompactDisc ref={svgRef} design={design} />
              )}
            </div>
          </div>
        </div>

        {/* Refined Footer */}
        <div className="absolute bottom-6 flex flex-col items-center gap-2">
          <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Ready for Generation</span>
          </div>
        </div>
      </div>

      {/* Controls Area */}
      <aside className="h-[50dvh] md:h-full md:w-[400px] lg:w-[450px] bg-slate-900/40 backdrop-blur-2xl border-t md:border-t-0 md:border-l border-white/10 z-20 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex-shrink-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none"></div>
        <EditorControls
          design={design}
          onChange={setDesign}
          onDownload={handleDownload}
        />
      </aside>
    </div>
  );
};

export default App;