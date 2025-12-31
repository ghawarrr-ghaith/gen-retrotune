import { DesignState, MediaType } from './types';

export const FONTS = [
  { name: 'Marker', value: "'Permanent Marker', cursive" },
  { name: 'Tech Mono', value: "'Roboto Mono', monospace" },
  { name: 'Clean', value: "'Inter', sans-serif" },
  { name: 'Retro Sci-Fi', value: "'Righteous', cursive" },
  { name: 'Pixel Arcade', value: "'Press Start 2P', cursive" },
  { name: 'Elegant', value: "'Playfair Display', serif" },
  { name: 'Typewriter', value: "'Courier Prime', monospace" },
  { name: 'Cinematic', value: "'Cinzel', serif" },
  { name: 'Cyber', value: "'Orbitron', sans-serif" },
  { name: 'Comic', value: "'Bangers', cursive" },
  { name: 'Brush', value: "'Rock Salt', cursive" },
];

export const INITIAL_DESIGN: DesignState = {
  type: MediaType.CASSETTE,
  primaryColor: '#F0F0F0',
  secondaryColor: '#FF6B6B',
  accentColor: '#4ECDC4',
  labelColor: '#FFFFFF',
  textColor: '#1A1A1A',
  title: 'Summer Mix 2024',
  artist: 'Various Artists',
  subtitle: 'High Fidelity',
  date: '2024',
  stickerStyle: 'none',
  fontFamily: "'Permanent Marker', cursive",
  textureOpacity: 0.1
};

export const THEMES = [
  {
    id: 'cyberpunk',
    name: 'Night City',
    style: {
      primaryColor: '#facc15', // Cyber Yellow
      secondaryColor: '#000000', 
      accentColor: '#171717',
      labelColor: '#facc15', 
      textColor: '#171717', 
      title: 'SAMURAI',
      artist: 'JOHNNY S.',
      subtitle: 'NEVER FADE AWAY',
      fontFamily: "'Orbitron', sans-serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.05
    }
  },
  {
    id: 'control',
    name: 'FBC Archives',
    style: {
      primaryColor: '#222222',
      secondaryColor: '#A30000', // Hiss Red
      accentColor: '#111111',
      labelColor: '#e5e5e5',
      textColor: '#A30000', // Red text on light label instead of dark text
      title: 'OBJECT OF POWER',
      artist: 'A. FADEN',
      subtitle: 'CLASSIFIED: TOP SECRET',
      fontFamily: "'Courier Prime', monospace",
      stickerStyle: 'none' as const,
      textureOpacity: 0.2
    }
  },
  {
    id: 'alanwake',
    name: 'Dark Place',
    style: {
      primaryColor: '#0f172a',
      secondaryColor: '#ea580c', // Flashlight/Flare Orange
      accentColor: '#000000',
      labelColor: '#1e293b',
      textColor: '#f8fafc',
      title: 'RETURN',
      artist: 'OLD GODS',
      subtitle: 'INITIATION 1: WE SING',
      fontFamily: "'Cinzel', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.35
    }
  },
  {
    id: 'bleach',
    name: 'Soul Reaper',
    style: {
      primaryColor: '#000000', // Shihakusho Black
      secondaryColor: '#ffffff', // White
      accentColor: '#ea580c', // Ichigo Hair Orange
      labelColor: '#171717',
      textColor: '#ffffff',
      title: 'BANKAI',
      artist: 'K. ICHIGO',
      subtitle: 'SOUL SOCIETY',
      fontFamily: "'Rock Salt', cursive",
      stickerStyle: 'none' as const,
      textureOpacity: 0.1
    }
  },
  {
    id: 'spyxfamily',
    name: 'Operation Strix',
    style: {
      primaryColor: '#db2777', // Anya Pink/Red
      secondaryColor: '#14532d', // Loid Green
      accentColor: '#fcd34d', // Gold stars
      labelColor: '#fdf2f8',
      textColor: '#831843',
      title: 'TOP SECRET',
      artist: 'FORGER FAMILY',
      subtitle: 'WAKU WAKU',
      fontFamily: "'Inter', sans-serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.05
    }
  },
  {
    id: 'dishonored',
    name: 'Void Walker',
    style: {
      primaryColor: '#1c1917', // Dark Stone
      secondaryColor: '#0e7490', // Void Blue/Energy
      accentColor: '#ca8a04', // Brass/Gold
      labelColor: '#292524',
      textColor: '#e7e5e4',
      title: 'OUTSIDER',
      artist: 'CORVO A.',
      subtitle: 'REVENGE SOLVES EVERYTHING',
      fontFamily: "'Playfair Display', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.4
    }
  },
  {
    id: 'rdr2',
    name: 'Outlaw',
    style: {
      primaryColor: '#7f1d1d', // Blood Red
      secondaryColor: '#000000',
      accentColor: '#451a03',
      labelColor: '#feba74', // Parchment
      textColor: '#451a03', // Dark Brown
      title: 'REDEMPTION',
      artist: 'A. MORGAN',
      subtitle: 'MAY I STAND UNSHAKEN',
      fontFamily: "'Courier Prime', monospace",
      stickerStyle: 'none' as const,
      textureOpacity: 0.45
    }
  },
  {
    id: 'chainsaw',
    name: 'Devil Hunter',
    style: {
      primaryColor: '#f97316', // Orange
      secondaryColor: '#18181b', // Black
      accentColor: '#dc2626', // Blood Red
      labelColor: '#f0f9ff',
      textColor: '#18181b',
      title: 'KICK BACK',
      artist: 'DENJI',
      subtitle: 'POCHITA',
      fontFamily: "'Bangers', cursive",
      stickerStyle: 'none' as const,
      textureOpacity: 0.15
    }
  },
  {
    id: 'spirited',
    name: 'Spirit Bath',
    style: {
      primaryColor: '#fff1f2', // Light Pink for both CD and Label
      secondaryColor: '#047857', 
      accentColor: '#fcd34d', 
      labelColor: '#fff1f2',
      textColor: '#881337', // Dark Red text for high contrast
      title: 'CHIHIRO',
      artist: 'THE BATHHOUSE',
      subtitle: 'NAME TAKEN',
      fontFamily: "'Playfair Display', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.1
    }
  },
  {
    id: 'elden',
    name: 'Tarnished',
    style: {
      primaryColor: '#1c1917', // Stone
      secondaryColor: '#ca8a04', // Grace Gold
      accentColor: '#57534e',
      labelColor: '#292524',
      textColor: '#fcd34d', // Gold text
      title: 'ELDEN LORD',
      artist: 'M. BLADE',
      subtitle: 'FINGER MAIDENLESS',
      fontFamily: "'Cinzel', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.3
    }
  },
  {
    id: 'solo',
    name: 'Shadow Monarch',
    style: {
      primaryColor: '#020617', // Abyss
      secondaryColor: '#3b82f6', // Glowing Blue
      accentColor: '#60a5fa',
      labelColor: '#0f172a',
      textColor: '#93c5fd', // Light Blue
      title: 'ARISE',
      artist: 'SUNG JINWOO',
      subtitle: 'SYSTEM: LEVEL UP',
      fontFamily: "'Orbitron', sans-serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.1
    }
  },
  {
    id: 'hades',
    name: 'Underworld',
    style: {
      primaryColor: '#18181b', // Charcoal
      secondaryColor: '#dc2626', // Blood
      accentColor: '#f59e0b', // Gold
      labelColor: '#450a0a', // Dark Red
      textColor: '#fcd34d',
      title: 'NO ESCAPE',
      artist: 'ZAGREUS',
      subtitle: 'IN THE BLOOD',
      fontFamily: "'Cinzel', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.2
    }
  },
  {
    id: 'hades2',
    name: 'Death Moon',
    style: {
      primaryColor: '#022c22', // Deep Swamp Green
      secondaryColor: '#2dd4bf', // Spectral Green
      accentColor: '#fbbf24', // Moon Gold
      labelColor: '#134e4a',
      textColor: '#ccfbf1',
      title: 'MELINOË',
      artist: 'HECATE',
      subtitle: 'DEATH TO CHRONOS',
      fontFamily: "'Cinzel', serif",
      stickerStyle: 'none' as const,
      textureOpacity: 0.25
    }
  },
  {
    id: 'jojo',
    name: 'Menacing',
    style: {
      primaryColor: '#f0f9ff', // Light Blue for both CD and Label
      secondaryColor: '#fcd34d', 
      accentColor: '#ec4899', 
      labelColor: '#f0f9ff',
      textColor: '#4c1d95', // Deep Purple text for high contrast
      title: 'STARDUST',
      artist: 'THE CRUSADERS',
      subtitle: 'STAND PROUD',
      fontFamily: "'Bangers', cursive",
      stickerStyle: 'none' as const,
      textureOpacity: 0.1
    }
  },
  {
    id: 'jjk',
    name: 'Cursed Object',
    style: {
      primaryColor: '#450a0a', // Dark Red
      secondaryColor: '#171717', // Black
      accentColor: '#f8fafc', // White
      labelColor: '#7f1d1d',
      textColor: '#ffffff',
      title: 'SPECIAL GRADE',
      artist: 'R. SUKUNA',
      subtitle: 'DOMAIN EXPANSION',
      fontFamily: "'Rock Salt', cursive",
      stickerStyle: 'none' as const,
      textureOpacity: 0.25,
      titleFontSize: 24, // Smaller title for this specific font/length
    }
  }
];
