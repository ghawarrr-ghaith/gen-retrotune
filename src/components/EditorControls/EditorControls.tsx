import React, { useState } from 'react';
import { DesignState } from '../../types';
import { Download } from 'lucide-react';
import { FormatSelector } from './FormatSelector';
import { ThemePresets } from './ThemePresets';
import { TypographyControls } from './TypographyControls';
import { AppearanceControls } from './AppearanceControls';
import { THEMES } from '../../constants';

interface EditorControlsProps {
    design: DesignState;
    onChange: (newDesign: DesignState) => void;
    onDownload: () => void;
}

const EditorControls: React.FC<EditorControlsProps> = ({ design, onChange, onDownload }) => {
    const updateField = (field: keyof DesignState, value: any) => {
        onChange({ ...design, [field]: value });
    };

    const applyTheme = (theme: typeof THEMES[0]) => {
        onChange({
            ...design,
            ...theme.style,
        });
    };

    const randomizeColors = () => {
        const colors = [
            '#EF4444', '#F97316', '#F59E0B', '#10B981', '#3B82F6',
            '#6366F1', '#8B5CF6', '#EC4899', '#1F2937', '#4B5563',
            '#FFFFFF', '#000000', '#06B6D4', '#84CC16', '#F43F5E'
        ];
        const randomColor = () => colors[Math.floor(Math.random() * colors.length)];

        const newLabelColor = randomColor();

        // Helper to get high contrast text color
        const getContrastColor = (hex: string) => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            return luminance > 0.6 ? '#0F172A' : '#FFFFFF';
        };

        onChange({
            ...design,
            primaryColor: randomColor(),
            secondaryColor: randomColor(),
            accentColor: randomColor(),
            labelColor: newLabelColor,
            textColor: getContrastColor(newLabelColor)
        });
    };

    return (
        <div className="p-4 md:p-8 h-full overflow-y-auto flex flex-col gap-8 custom-scrollbar relative z-10">
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <FormatSelector design={design} updateField={updateField} />
            </section>

            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 [animation-delay:100ms]">
                <ThemePresets applyTheme={applyTheme} />
            </section>

            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 [animation-delay:200ms]">
                <TypographyControls design={design} updateField={updateField} />

                <AppearanceControls
                    design={design}
                    updateField={updateField}
                    randomizeColors={randomizeColors}
                />

                <div className="pt-4 mt-8 sticky bottom-0 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent pb-4">
                    <button
                        onClick={onDownload}
                        className="group relative w-full overflow-hidden bg-white text-slate-900 py-4 md:py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:shadow-white/20"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <Download size={24} strokeWidth={3} />
                        <span>EXPORT DESIGN</span>
                    </button>
                    <p className="text-center text-[10px] text-slate-500 font-bold tracking-[0.2em] mt-4 uppercase">High Resolution • 300 DPI Ready</p>
                </div>
            </div>
        </div>
    );
};

export default EditorControls;
