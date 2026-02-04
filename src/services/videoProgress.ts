import { useUserStore } from '../store';
import { ContinueWatchingItem } from '../types';

const CONTINUE_WATCHING_THRESHOLD = 0.1; // Add to list after 10% watched
const COMPLETED_THRESHOLD = 0.9; // Mark as watched after 90% completed

// Get progress for a specific video from the store
export function getVideoProgress(videoId: string): ContinueWatchingItem | undefined {
  const { continueWatching } = useUserStore.getState();
  return continueWatching.find(item => item.videoId === videoId);
}

// Save or update video progress directly to store (call on unmount)
export function saveVideoProgress(
  videoId: string,
  title: string,
  thumbnailUrl: string,
  videoUrl: string,
  position: number,
  duration: number
): void {
  if (duration === 0) return;

  const progress = Math.min(position / duration, 1);

  const item: ContinueWatchingItem = {
    videoId,
    title,
    thumbnailUrl,
    videoUrl,
    progress,
    position,
    duration,
    lastWatched: Date.now(),
  };

  useUserStore.getState().addToContinueWatching(item);
}

// Remove a video from progress
export function removeVideoProgress(videoId: string): void {
  useUserStore.getState().removeFromContinueWatching(videoId);
}

// Check if a video should be in "Continue Watching" list
export function shouldShowInContinueWatching(videoId: string): boolean {
  const progress = getVideoProgress(videoId);
  if (!progress) return false;

  return (
    progress.progress > CONTINUE_WATCHING_THRESHOLD &&
    progress.progress < COMPLETED_THRESHOLD
  );
}

// Check if a video is completed
export function isVideoCompleted(videoId: string): boolean {
  const progress = getVideoProgress(videoId);
  if (!progress) return false;

  return progress.progress >= COMPLETED_THRESHOLD;
}

// Get all "Continue Watching" items from the store
export function getContinueWatchingItems(): ContinueWatchingItem[] {
  const { continueWatching } = useUserStore.getState();

  return continueWatching.filter(item =>
    item.progress > CONTINUE_WATCHING_THRESHOLD &&
    item.progress < COMPLETED_THRESHOLD
  );
}

// Clear all progress
export function clearAllProgress(): void {
  useUserStore.getState().clearContinueWatching();
}

// Format progress as percentage
export function formatProgressPercentage(progress: number): string {
  return `${Math.round(progress * 100)}%`;
}

// Format remaining time
export function formatRemainingTime(position: number, duration: number): string {
  const remaining = Math.max(0, duration - position);
  const mins = Math.floor(remaining / 60);
  return `${mins}m left`;
}
