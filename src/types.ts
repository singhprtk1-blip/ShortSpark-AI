export type Platform = 'YouTube Shorts' | 'Instagram Reels' | 'Facebook video';

export type OutputStyle = 'Emotional' | 'Educational' | 'Entertaining' | 'Controversial' | 'Storytelling';

export interface GeneratorInput {
  niche: string;
  targetAudience: string;
  language: string;
  tone: string;
  platform: Platform;
  goal: string;
  style: OutputStyle;
}

export interface Script {
  id: number;
  title: string;
  visuals: string;
  audio: string;
}

export interface GeneratedResult {
  hooks: string[];
  scripts: Script[];
  titles: string[];
  caption: string;
  hashtags: string[];
  ctas: string[];
}

export interface CarouselSlide {
  slide: number;
  title: string;
  content: string;
}

export interface RepurposeResult {
  topic: string;
  shortScript: {
    title: string;
    visuals: string;
    audio: string;
  };
  carouselPost: CarouselSlide[];
  caption: string;
  hashtags: string[];
}

export interface SavedItem {
  id: string;
  type: 'generation' | 'repurpose';
  timestamp: string;
  input: GeneratorInput | { topic: string; platform: Platform };
  content: GeneratedResult | RepurposeResult;
  notes?: string;
}

export interface UserState {
  plan: 'Free' | 'Pro';
  generationsCount: number;
  maxFreeGenerations: number;
  isLoggedIn: boolean;
  email: string;
}
