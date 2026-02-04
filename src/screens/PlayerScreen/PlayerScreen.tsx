import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useIsFocused } from '@react-navigation/native';
import { useContentStore, usePlayerStore } from '../../store';
import { VideoPlayer } from '../../components/player';
import { TVButton } from '../../components/tv';
import { theme } from '../../theme';
import { SpatialNavigationRoot } from 'react-tv-space-navigation';

export type PlayerScreenParams = {
  videoId: string;
  videoUrl?: string;
  title?: string;
  thumbnailUrl?: string;
};

type Props = NativeStackScreenProps<any, 'PlayerScreen'>;

export function PlayerScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const isFocused = useIsFocused();
  const { activeItemId, allVideos } = useContentStore();

  const activeItem = allVideos[activeItemId ?? ''];

  const {
    id: videoId,
    videoUrl: routeVideoUrl,
    title: routeTitle,
    thumbnailUrl,
  } = activeItem ?? {};

  const { currentVideoUrl, setCurrentVideo, reset } = usePlayerStore();

  // Set up video on mount
  useEffect(() => {
    if (videoId && routeVideoUrl) {
      setCurrentVideo(videoId, routeVideoUrl);
    }

    return () => {
      // Clean up on unmount
      reset();
    };
  }, [videoId, routeVideoUrl, setCurrentVideo, reset]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleVideoEnd = () => {
    // Auto-play next video or navigate back
    navigation.goBack();
  };

  // Use TikTok-style vertical orientation (9:16)
  const isVertical = height > width;
  const videoHeight = isVertical ? height : width * 0.5625; // 16:9 for horizontal

  if (!currentVideoUrl || !videoId) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No video URL provided</Text>
        <TVButton
          title="Go Back"
          onPress={handleBack}
          variant="primary"
          style={styles.backButton}
        />
      </View>
    );
  }

  return (
    <SpatialNavigationRoot isActive={isFocused}>
      <View style={[styles.container, { height }]}>
        <VideoPlayer
          onBack={handleBack}
          videoUrl={currentVideoUrl}
          videoId={videoId}
          title={routeTitle || 'Video'}
          thumbnailUrl={thumbnailUrl || ''}
          style={{ width, height: videoHeight }}
          onEnd={handleVideoEnd}
        />
      </View>
    </SpatialNavigationRoot>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.black,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    backgroundColor:
      'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: theme.borderRadius.md,
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
  title: {
    ...theme.textStyles.h3,
    color: theme.colors.white,
    marginLeft: theme.spacing.md,
    flex: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: theme.spacing.xxl,
  },
  errorText: {
    ...theme.textStyles.h3,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
  },
});
