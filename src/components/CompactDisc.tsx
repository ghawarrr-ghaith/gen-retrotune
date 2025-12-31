import React, { forwardRef } from 'react';
import { DesignState } from '../types';

interface CompactDiscProps {
  design: DesignState;
}

const CompactDisc = forwardRef<SVGSVGElement, CompactDiscProps>(({ design }, ref) => {
  const {
    primaryColor, secondaryColor, accentColor, labelColor, textColor,
    title, artist, subtitle, stickerStyle, fontFamily, textureOpacity,
    titleFontSize, artistFontSize
  } = design;

  return (
    <svg
      ref={ref}
      viewBox="0 0 500 500"
      className="w-full h-auto drop-shadow-2xl"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="noise" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.1 0" in="noise" result="coloredNoise" />
          <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="composite" />
        </filter>
        <linearGradient id="rainbowSheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff0000" stopOpacity="0.05" />
          <stop offset="20%" stopColor="#ffff00" stopOpacity="0.05" />
          <stop offset="40%" stopColor="#00ff00" stopOpacity="0.05" />
          <stop offset="60%" stopColor="#00ffff" stopOpacity="0.05" />
          <stop offset="80%" stopColor="#0000ff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="discShine" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="40%" stopColor="transparent" />
          <stop offset="42%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="45%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* Main Disc Body */}
      <circle cx="250" cy="250" r="245" fill="#f0f0f0" />
      {/* Printable Area Background */}
      <circle cx="250" cy="250" r="240" fill={primaryColor} />

      {/* Texture Overlay */}
      {textureOpacity > 0 && (
        <circle cx="250" cy="250" r="240" filter="url(#noise)" opacity={textureOpacity} pointerEvents="none" />
      )}

      {/* Design Patterns Disabled */}

      {/* Text Area */}
      <text x="250" y="120" textAnchor="middle" fill={textColor} fontFamily={fontFamily} fontSize={titleFontSize || 36}>
        {title}
      </text>
      <text x="250" y="380" textAnchor="middle" fill={textColor} fontFamily={fontFamily} fontSize={artistFontSize || 18} letterSpacing="1" opacity="0.8">
        {artist}
      </text>

      {/* Curved text approximation or side text */}
      <text x="430" y="250" textAnchor="middle" fill={textColor} fontFamily="'Inter', sans-serif" fontSize="12" transform="rotate(90 430 250)" opacity="0.6">
        {subtitle}
      </text>

      {/* Inner Clear Ring */}
      <circle cx="250" cy="250" r="80" fill="#e0e0e0" opacity="0.5" />
      <circle cx="250" cy="250" r="75" fill="none" stroke="#ccc" strokeWidth="1" />

      {/* Center Hole */}
      <circle cx="250" cy="250" r="35" fill="white" stroke="#ddd" strokeWidth="2" />
      <circle cx="250" cy="250" r="240" fill="url(#rainbowSheen)" pointerEvents="none" />
      <circle cx="250" cy="250" r="240" fill="url(#discShine)" pointerEvents="none" />

    </svg>
  );
});

CompactDisc.displayName = 'CompactDisc';

export default CompactDisc;