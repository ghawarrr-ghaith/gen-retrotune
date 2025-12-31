export enum MediaType {
  CASSETTE = 'CASSETTE',
  CD = 'CD'
}

export interface DesignState {
  type: MediaType;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  labelColor: string;
  textColor: string;
  title: string;
  artist: string;
  subtitle: string;
  date: string;
  stickerStyle: 'none' | 'stripe' | 'geometric';
  fontFamily: string;
  textureOpacity: number;
  titleFontSize?: number;
  artistFontSize?: number;
}

export interface GeminiResponse {
  title: string;
  artist: string;
  subtitle: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    label: string;
    text: string;
  }
}