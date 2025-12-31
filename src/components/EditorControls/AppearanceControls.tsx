import React from 'react';
import { Palette, RefreshCcw, Layers } from 'lucide-react';
import { DesignState } from '../../types';

interface AppearanceControlsProps {
    design: DesignState;
    updateField: (field: keyof DesignState, value: any) => void;
    randomizeColors: () => void;
}

export const AppearanceControls: React.FC<AppearanceControlsProps> = ({ design, updateField, randomizeColors }) => {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex justify-between items-end border-b border-white/10 pb-3">
                <div className="flex flex-col">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Visual Settings</h3>
                    <div className="text-sm font-bold text-white flex items-center gap-2">
                        <Palette size={16} className="text-cyan-400" />
                        Aesthetics
                    </div>
                </div>
                <button
                    onClick={randomizeColors}
                    className="group text-[10px] font-bold text-cyan-400 hover:text-white flex items-center gap-1.5 transition-all bg-cyan-400/10 hover:bg-cyan-400 px-3 py-1.5 rounded-full border border-cyan-400/20"
                >
                    <RefreshCcw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                    SHUFFLE
                </button>
            </div>

            <div className="space-y-8">
                {/* Texture Control */}
                <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5">
                    <div className="flex justify-between mb-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Layers size={14} className="text-slate-500" /> GRUNGE & TEXTURE
                        </label>
                        <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md">
                            {Math.round(design.textureOpacity * 100)}%
                        </span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="0.5"
                        step="0.05"
                        value={design.textureOpacity}
                        onChange={(e) => updateField('textureOpacity', parseFloat(e.target.value))}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 hover:accent-white transition-all"
                    />
                </div>

                {/* Color Palette Grid */}
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Studio Palette</label>
                    <div className="grid grid-cols-5 gap-3">
                        {[
                            { label: 'BODY', key: 'primaryColor' },
                            { label: 'DETAIL', key: 'secondaryColor' },
                            { label: 'ACCENT', key: 'accentColor' },
                            { label: 'LABEL', key: 'labelColor' },
                            { label: 'TEXT', key: 'textColor' },
                        ].map((c) => (
                            <div key={c.key} className="flex flex-col items-center gap-2 group">
                                <div className="relative w-full aspect-square rounded-xl overflow-hidden border-2 border-white/5 group-hover:border-cyan-400/50 group-hover:scale-105 transition-all duration-300 shadow-xl">
                                    <input
                                        type="color"
                                        value={(design as any)[c.key]}
                                        onChange={(e) => updateField(c.key as keyof DesignState, e.target.value)}
                                        className="absolute inset-[-50%] w-[200%] h-[200%] cursor-pointer p-0 m-0 border-0"
                                    />
                                </div>
                                <span className="text-[8px] font-black text-slate-500 text-center tracking-tighter truncate w-full group-hover:text-slate-300 transition-colors">{c.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
