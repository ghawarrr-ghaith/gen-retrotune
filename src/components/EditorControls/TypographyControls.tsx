import React from 'react';
import { Type as TypeIcon } from 'lucide-react';
import { DesignState } from '../../types';
import { FONTS } from '../../constants';

interface TypographyControlsProps {
    design: DesignState;
    updateField: (field: keyof DesignState, value: any) => void;
}

export const TypographyControls: React.FC<TypographyControlsProps> = ({ design, updateField }) => {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex flex-col border-b border-white/10 pb-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Content & Style</h3>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                    <TypeIcon size={16} className="text-cyan-400" />
                    Typography
                </div>
            </div>

            <div className="space-y-6">
                {/* Font Selector */}
                <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5 group hover:border-white/10 transition-all">
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">CHARACTER SET</label>
                    <div className="relative">
                        <select
                            value={design.fontFamily}
                            onChange={(e) => updateField('fontFamily', e.target.value)}
                            className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-white focus:border-cyan-400 outline-none appearance-none cursor-pointer transition-all"
                        >
                            {FONTS.map(f => (
                                <option key={f.name} value={f.value} className="bg-slate-900">{f.name}</option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-cyan-400 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                </div>

                {/* Text Inputs */}
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">PRIMARY TITLE</label>
                            <input
                                type="text"
                                placeholder="ALBUM NAME"
                                value={design.title}
                                onChange={(e) => updateField('title', e.target.value)}
                                className="w-full bg-slate-950/30 border border-white/5 rounded-xl px-4 py-3.5 text-sm font-bold text-white focus:border-cyan-400 focus:bg-slate-950/50 outline-none placeholder-slate-700 transition-all shadow-inner"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">RECORDING ARTIST</label>
                            <input
                                type="text"
                                placeholder="STUDIO NAME"
                                value={design.artist}
                                onChange={(e) => updateField('artist', e.target.value)}
                                className="w-full bg-slate-950/30 border border-white/5 rounded-xl px-4 py-3.5 text-sm font-bold text-white focus:border-cyan-400 focus:bg-slate-950/50 outline-none placeholder-slate-700 transition-all shadow-inner"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">ANNOTATIONS / SUBTITLE</label>
                        <input
                            type="text"
                            placeholder="YEAR, GENRE, OR EXTRA DETAILS"
                            value={design.subtitle}
                            onChange={(e) => updateField('subtitle', e.target.value)}
                            className="w-full bg-slate-950/30 border border-white/5 rounded-xl px-4 py-3.5 text-sm font-bold text-white focus:border-cyan-400 focus:bg-slate-950/50 outline-none placeholder-slate-700 transition-all shadow-inner"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
