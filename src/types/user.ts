// User-related types

export interface UserPreferences {
  // Future user preferences can be added here
  autoplayEnabled: boolean;
}

export interface ContinueWatchingItem {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  progress: number; // 0-1 (percentage)
  position: number; // Current position in seconds
  duration: number; // Total duration in seconds
  lastWatched: number; // Timestamp
}
