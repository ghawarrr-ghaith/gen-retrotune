import React from 'react';
import { Sparkles } from 'lucide-react';

interface AIGeneratorProps {
    mood: string;
    setMood: (mood: string) => void;
    isGenerating: boolean;
    handleMagic: () => void;
}

export const AIGenerator: React.FC<AIGeneratorProps> = ({ mood, setMood, isGenerating, handleMagic }) => {
    return (
        <div className="bg-slate-900/50 p-4 rounded-xl border border-indigo-500/30 relative overflow-hidden group shrink-0">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <label className="block text-xs font-bold text-indigo-300 mb-2 uppercase tracking-wider flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-400" /> AI Designer
            </label>
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Describe a vibe..."
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleMagic()}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors min-w-0"
                />
                <button
                    onClick={handleMagic}
                    disabled={!mood || isGenerating}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold text-xs transition-colors whitespace-nowrap"
                >
                    {isGenerating ? '...' : 'Go'}
                </button>
            </div>
        </div>
    );
};
