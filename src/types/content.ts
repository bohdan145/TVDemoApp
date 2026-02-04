// Content types for the TV app

export type SectionType = 'continue_watching' | 'coming_soon' | 'default';

export interface Item {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: number;
  comingSoon?: boolean;
  releaseDate?: string;
  progress?: number; // 0-1 (percentage)
}

export interface Banner {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  targetVideoId: string;
  order: number;
}

export interface Section {
  id: string;
  title: string;
  type: SectionType;
  items: Item[];
  order: number;
}

export interface HomeContent {
  sections: Section[];
}

// Video progress types
export interface VideoProgress {
  videoId: string;
  position: number; // Current position in seconds
  duration: number; // Total duration in seconds
  lastWatched: number; // Timestamp
  thumbnailUrl: string;
  title: string;
  videoUrl: string;
}
