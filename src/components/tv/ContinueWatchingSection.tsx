import React, { useMemo } from 'react';
import { useContentStore, useUserStore } from '../../store';
import { TVSectionRow } from './TVSectionRow';

export function ContinueWatchingSection({
  onItemPress,
}: {
  onItemPress?: (itemId?: string) => void;
}) {
  const { continueWatching } = useUserStore();
  const { allVideos } = useContentStore();

  const continueSection = useMemo(() => {
    return {
      id: `continue-watching`,
      title: 'Continue watching',
      type: 'default' as const,
      order: -1,
      items: continueWatching
        .map(item => ({
          ...allVideos[item.videoId],
          progress: item.progress,
        }))
        .filter(Boolean),
    };
  }, [continueWatching, allVideos]);

  if (continueWatching.length === 0) return null;

  return <TVSectionRow section={continueSection} onItemPress={onItemPress} />;
}
