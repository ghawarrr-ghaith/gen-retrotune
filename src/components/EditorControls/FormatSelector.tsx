import React from 'react';
import { CassetteTape, Disc } from 'lucide-react';
import { DesignState, MediaType } from '../../types';

interface FormatSelectorProps {
    design: DesignState;
    updateField: (field: keyof DesignState, value: any) => void;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ design, updateField }) => {
    return (
        <div className="flex flex-col gap-4 animate-in fade-in duration-700">
            <div className="flex flex-col border-b border-white/10 pb-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Hardware Interface</h3>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                    <CassetteTape size={16} className="text-cyan-400" />
                    Media Format
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button
                    onClick={() => updateField('type', MediaType.CASSETTE)}
                    className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-[2rem] border-2 transition-all duration-500 ${design.type === MediaType.CASSETTE
                        ? 'border-cyan-400 bg-cyan-400/10 text-white shadow-[0_15px_30px_rgba(34,211,238,0.15)] scale-100'
                        : 'border-white/5 bg-white/[0.02] text-slate-500 hover:border-white/10 hover:bg-white/5 scale-95'
                        }`}
                >
                    <div className={`p-3 rounded-2xl transition-all duration-500 ${design.type === MediaType.CASSETTE ? 'bg-cyan-400 text-slate-950 rotate-0' : 'bg-slate-800 text-slate-500 -rotate-12 group-hover:rotate-0'}`}>
                        <CassetteTape size={24} strokeWidth={2.5} />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${design.type === MediaType.CASSETTE ? 'text-white' : 'text-slate-600 group-hover:text-slate-400'}`}>Tape</span>
                </button>

                <button
                    onClick={() => updateField('type', MediaType.CD)}
                    className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-[2rem] border-2 transition-all duration-500 ${design.type === MediaType.CD
                        ? 'border-blue-500 bg-blue-500/10 text-white shadow-[0_15px_30px_rgba(59,130,246,0.15)] scale-100'
                        : 'border-white/5 bg-white/[0.02] text-slate-500 hover:border-white/10 hover:bg-white/5 scale-95'
                        }`}
                >
                    <div className={`p-3 rounded-2xl transition-all duration-500 ${design.type === MediaType.CD ? 'bg-blue-500 text-slate-950 rotate-0' : 'bg-slate-800 text-slate-500 rotate-12 group-hover:rotate-0'}`}>
                        <Disc size={24} strokeWidth={2.5} />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${design.type === MediaType.CD ? 'text-white' : 'text-slate-600 group-hover:text-slate-400'}`}>Disc</span>
                </button>
            </div>
        </div>
    );
};
