import React, { forwardRef } from 'react';
import { DesignState } from '../types';

interface CassetteProps {
  design: DesignState;
}

const Cassette = forwardRef<SVGSVGElement, CassetteProps>(({ design }, ref) => {
  const {
    primaryColor, secondaryColor, accentColor, labelColor, textColor,
    title, artist, subtitle, stickerStyle, fontFamily, textureOpacity,
    titleFontSize, artistFontSize
  } = design;

  // Helpers for geometric patterns
  const darkerPrimary = '#00000033'; // Semi-transparent black for shadows
  const lighterPrimary = '#ffffff22'; // Semi-transparent white for highlights

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 400"
      className="w-full h-auto drop-shadow-2xl"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="noise" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="4" result="noise" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.15 0" in="noise" result="coloredNoise" />
          <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="composite" />
        </filter>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
        </linearGradient>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke={textColor} strokeOpacity="0.1" strokeWidth="0.5" />
        </pattern>
      </defs>

      {/* --- Main Chassis --- */}
      {/* Base Shape */}
      <rect x="20" y="20" width="560" height="360" rx="20" fill={primaryColor} stroke="#111" strokeWidth="3" />
      <rect x="20" y="20" width="560" height="360" rx="20" fill="url(#bodyGradient)" pointerEvents="none" />

      {/* Bottom Trapezoid Area (The thickened part where tape touches head) */}
      <path d="M 60,380 L 540,380 L 520,320 L 80,320 Z" fill={primaryColor} stroke="#111" strokeWidth="2" />
      <path d="M 60,380 L 540,380 L 520,320 L 80,320 Z" fill="black" fillOpacity="0.1" pointerEvents="none" />

      {/* Grip Lines Top */}
      <path d="M 50,30 L 550,30" stroke="#000" strokeOpacity="0.2" strokeWidth="2" />
      <path d="M 50,35 L 550,35" stroke="#000" strokeOpacity="0.2" strokeWidth="2" />

      {/* Label Area */}
      <path
        d="M 40,50 L 560,50 L 560,260 C 560,280 540,290 520,290 L 80,290 C 60,290 40,280 40,260 Z"
        fill={labelColor}
        stroke="none"
      />

      {/* --- Text Content --- */}
      <text x="300" y="95" textAnchor="middle" fill={textColor} fontFamily={fontFamily} fontSize={titleFontSize || 34}>
        {title}
      </text>
      <text x="300" y="125" textAnchor="middle" fill={textColor} fontFamily={fontFamily} fontSize={artistFontSize || 16} letterSpacing="2" opacity="0.85">
        {artist.toUpperCase()}
      </text>

      <text x="70" y="270" textAnchor="start" fill={textColor} fontFamily="'Inter', sans-serif" fontSize="14" fontWeight="900">
        A
      </text>
      <text x="530" y="270" textAnchor="end" fill={textColor} fontFamily="'Inter', sans-serif" fontSize="14" fontWeight="900">
        STEREO
      </text>

      {/* --- Tape Window --- */}
      {/* Outline */}
      <rect x="130" y="140" width="340" height="110" rx="10" fill={primaryColor} stroke="#222" strokeWidth="2" />
      {/* Inner dark plastic */}
      <rect x="140" y="150" width="320" height="90" rx="5" fill="#222" />

      {/* Tape Spools Background */}
      <circle cx="210" cy="195" r="38" fill="#111" />
      <circle cx="390" cy="195" r="38" fill="#111" />

      {/* Tape Color (The actual magnetic tape) */}
      <circle cx="210" cy="195" r="35" fill="none" stroke={secondaryColor} strokeWidth="18" />
      <circle cx="390" cy="195" r="24" fill="none" stroke={secondaryColor} strokeWidth="12" />

      {/* Spool Teeth (White plastic parts) */}
      <g transform="translate(210, 195)">
        <circle r="12" fill="#fff" />
        <path d="M -12,0 L 12,0 M 0,-12 L 0,12 M -8,-8 L 8,8 M -8,8 L 8,-8" stroke="#333" strokeWidth="2" />
      </g>
      <g transform="translate(390, 195)">
        <circle r="12" fill="#fff" />
        <path d="M -12,0 L 12,0 M 0,-12 L 0,12 M -8,-8 L 8,8 M -8,8 L 8,-8" stroke="#333" strokeWidth="2" />
      </g>

      {/* Window Plastic Reflection */}
      <rect x="140" y="150" width="320" height="90" rx="5" fill="url(#bodyGradient)" opacity="0.4" pointerEvents="none" />
      <path d="M 140,150 L 180,240 L 420,240 L 460,150" fill="rgba(255,255,255,0.05)" pointerEvents="none" />

      {/* Screws */}
      {[
        { x: 40, y: 40 }, { x: 560, y: 40 },
        { x: 40, y: 360 }, { x: 560, y: 360 },
        { x: 300, y: 350 }
      ].map((pos, i) => (
        <g key={i} transform={`translate(${pos.x}, ${pos.y})`}>
          <circle r="6" fill="#444" stroke="#222" />
          <path d="M -4,0 L 4,0 M 0,-4 L 0,4" stroke="#222" strokeWidth="2" transform="rotate(45)" />
        </g>
      ))}

      {/* Bottom Text/Subtitle */}
      <text x="300" y="375" textAnchor="middle" fill={textColor} fontFamily="'Roboto Mono', monospace" fontSize="9" opacity="0.6">
        {subtitle}
      </text>

      {/* Texture Overlay */}
      {textureOpacity > 0 && (
        <rect x="0" y="0" width="600" height="400" filter="url(#noise)" opacity={textureOpacity} pointerEvents="none" />
      )}
    </svg>
  );
});

Cassette.displayName = 'Cassette';

export default Cassette;