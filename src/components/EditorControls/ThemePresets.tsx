import React from 'react';
import { SwatchBook } from 'lucide-react';
import { THEMES } from '../../constants';

interface ThemePresetsProps {
    applyTheme: (theme: typeof THEMES[0]) => void;
}

export const ThemePresets: React.FC<ThemePresetsProps> = ({ applyTheme }) => {
    return (
        <div className="space-y-4 animate-in fade-in duration-700">
            <div className="flex flex-col border-b border-white/10 pb-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Curation</h3>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                    <SwatchBook size={16} className="text-cyan-400" />
                    Studio Presets
                </div>
            </div>

            <div className="flex flex-wrap gap-2 pb-2">
                {THEMES.map(theme => (
                    <button
                        key={theme.id}
                        onClick={() => applyTheme(theme)}
                        className="px-4 py-2 bg-white/[0.03] border border-white/5 rounded-full hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white active:scale-95"
                    >
                        {theme.name}
                    </button>
                ))}
            </div>
        </div>
    );
};
