
export enum AppView {
  LANDING = 'LANDING',
  AI_STUDIO = 'AI_STUDIO'
}

export enum StudioStep {
  SETUP = 'SETUP',
  WALLPAPER = 'WALLPAPER',
  RESULT = 'RESULT'
}

export interface RoomData {
  width: string;
  height: string;
  baseColor: string;
}

export type WallpaperStyle = 
  | 'Modern' 
  | 'Minimal' 
  | 'Luxury' 
  | 'Marble' 
  | 'Floral' 
  | '3D Texture' 
  | 'Kids' 
  | 'Office' 
  | 'Abstract';

export interface WallpaperOption {
  id: WallpaperStyle;
  image: string;
  description: string;
}
