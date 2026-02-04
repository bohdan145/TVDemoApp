import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  ViewStyle,
  useTVEventHandler,
  Pressable,
  Platform,
} from 'react-native';
import Video, {
  OnProgressData,
  OnLoadData,
  VideoRef,
} from 'react-native-video';
import { usePlayerStore } from '../../store';
import { saveVideoProgress, getVideoProgress } from '../../services';
import { theme } from '../../theme';
import { PauseIcon } from './PauseIcon';
import { PlayIcon } from './PlayIcon';
import {
  DefaultFocus,
  SpatialNavigationFocusableView,
  SpatialNavigationView,
} from 'react-tv-space-navigation';
import { scaledPixels } from '../../utils/scaled-pixels';

const UI_HIDE_DELAY = 5000; // 5 seconds

export interface VideoPlayerProps {
  videoUrl: string;
  videoId: string;
  title: string;
  thumbnailUrl: string;
  episodeNumber?: number;
  seriesName?: string;
  totalEpisodes?: number;
  onBack?: () => void;
  style?: ViewStyle;
  onEnd?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  videoId,
  title,
  thumbnailUrl,
  onBack,
  style,
  onEnd,
}) => {
  const videoRef = useRef<VideoRef>(null);

  const {
    isPlaying,
    currentPosition,
    duration,
    isLoading,
    error,
    setPlaying,
    setPosition,
    setDuration,
    setLoading,
    setError,
  } = usePlayerStore();

  const [savedPosition, setSavedPosition] = useState(0);
  const [uiVisible, setUiVisible] = useState(true);
  const inactivityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Ref to track progress
  const progressRef = useRef({
    position: 0,
    duration: 0,
  });

  // Show UI and restart inactivity timer
  const showUi = useCallback(
    (playing?: boolean) => {
      setUiVisible(true);

      // Clear existing timer
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }

      // Use provided playing state or current state
      const shouldPlay = playing !== undefined ? playing : isPlaying;

      // Only set new timer if video is playing
      if (shouldPlay) {
        inactivityTimerRef.current = setTimeout(() => {
          setUiVisible(false);
        }, UI_HIDE_DELAY);
      }
    },
    [isPlaying],
  );

  // Auto-hide UI when isPlaying changes
  useEffect(() => {
    if (isPlaying) {
      // Clear existing timer
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      // Set new timer to hide UI
      inactivityTimerRef.current = setTimeout(() => {
        setUiVisible(false);
      }, UI_HIDE_DELAY);
    } else {
      // Keep UI visible when paused
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }
    }

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isPlaying]);

  // Handle TV remote events
  useTVEventHandler((evt: any) => {
    // Only show UI on actual user interactions, not focus events
    const shouldShowUi = [
      'select',
      'play',
      'pause',
      'up',
      'down',
      'left',
      'right',
    ].includes(evt.eventType);

    if (shouldShowUi) {
      showUi();
    }

    // Handle specific keys
    if (evt.eventType === 'right') {
      handleSeek(10);
    } else if (evt.eventType === 'left') {
      handleSeek(-10);
    }
  });

  useEffect(() => {
    const progress = getVideoProgress(videoId);
    if (progress) {
      setSavedPosition(progress.position);
    }
  }, [videoId]);

  // Save progress to store on unmount
  useEffect(() => {
    return () => {
      if (
        progressRef.current.duration > 0 &&
        progressRef.current.position > 0
      ) {
        saveVideoProgress(
          videoId,
          title,
          thumbnailUrl,
          videoUrl,
          progressRef.current.position,
          progressRef.current.duration,
        );
      }
    };
  }, [videoId, title, thumbnailUrl, videoUrl]);

  const handleLoad = (data: OnLoadData) => {
    setDuration(data.duration);
    setLoading(false);

    // Seek to saved position if exists
    if (savedPosition > 0 && data.duration) {
      videoRef.current?.seek(savedPosition);
    }
  };

  const handleProgress = (data: OnProgressData) => {
    setPosition(data.currentTime);

    const currentDuration = duration || data.seekableDuration;
    if (currentDuration > 0 && data.currentTime > 0) {
      progressRef.current = {
        position: data.currentTime,
        duration: currentDuration,
      };
    }
  };

  const handleEnd = () => {
    setPlaying(false);
    onEnd?.();
  };

  const handleError = (videoError: any) => {
    const errorMessage =
      videoError?.error?.errorString || videoError?.error || 'Unknown error';
    console.error('Video player error:', videoError);
    setError(errorMessage);
    setLoading(false);
  };

  const togglePlayback = () => {
    if (error) return;
    const newPlayingState = !isPlaying;
    setPlaying(newPlayingState);
    // Show UI when toggling playback - pass new state for timer logic
    showUi(newPlayingState);
  };

  const handleSeek = (seconds: number) => {
    const newPosition = Math.max(
      0,
      Math.min(currentPosition + seconds, duration),
    );
    videoRef.current?.seek(newPosition);
    setPosition(newPosition);
  };

  const formatTime = (seconds: number): string => {
    if (!seconds || !duration) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SpatialNavigationView direction="vertical">
      <View style={[styles.container, style]}>
        <Video
          ref={videoRef}
          source={{ uri: videoUrl }}
          style={styles.video}
          resizeMode="contain"
          paused={!isPlaying}
          onLoad={handleLoad}
          onProgress={handleProgress}
          onEnd={handleEnd}
          onError={handleError}
          progressUpdateInterval={1000}
          ignoreSilentSwitch="ignore"
          preventsDisplaySleepDuringVideoPlayback={true}
        />

        {/* Loading indicator */}
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.pink} />
          </View>
        )}

        {/* Error message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
          </View>
        )}

        {/* UI Overlay - shown when uiVisible is true */}
        {uiVisible && (
          <>
            {/* Top Bar - Back button */}
            <View style={styles.topBar}>
              <SpatialNavigationFocusableView onSelect={onBack}>
                {({ isFocused }) => (
                  <View
                    style={[
                      styles.iconButton,
                      isFocused && styles.iconButtonFocused,
                    ]}
                  >
                    <Text style={styles.backArrowIcon}>←</Text>
                  </View>
                )}
              </SpatialNavigationFocusableView>
            </View>

            {/* Bottom Controls */}
            {duration > 0 && (
              <View style={styles.bottomControls}>
                <View>
                  <Text style={styles.titleText}>{title}</Text>
                </View>
                <View style={styles.controlsRow}>
                  {/* Play/Pause button */}
                  <DefaultFocus>
                    <SpatialNavigationFocusableView onSelect={togglePlayback}>
                      {({ isFocused }) => (
                        <Pressable
                          tvFocusable
                          style={[
                            styles.controlButton,
                            { opacity: isFocused ? 0.5 : 1 },
                          ]}
                        >
                          {isPlaying ? <PauseIcon /> : <PlayIcon />}
                        </Pressable>
                      )}
                    </SpatialNavigationFocusableView>
                  </DefaultFocus>

                  {/* Time display */}
                  <Text style={styles.timeText}>
                    {formatTime(currentPosition)}
                  </Text>

                  {/* Progress bar with pink dot */}
                  <View style={styles.progressBar}>
                    <View style={styles.progressBackground}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${(currentPosition / duration) * 100}%` },
                        ]}
                      />
                      <View
                        style={[
                          styles.progressDot,
                          { left: `${(currentPosition / duration) * 100}%` },
                        ]}
                      />
                    </View>
                  </View>

                  {/* Duration */}
                  <Text style={styles.timeText}>{formatTime(duration)}</Text>
                </View>
              </View>
            )}
          </>
        )}
      </View>
    </SpatialNavigationView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  errorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: theme.spacing.xl,
  },
  errorText: {
    ...theme.textStyles.body,
    color: theme.colors.error,
    textAlign: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    zIndex: 10,
  },
  iconButton: {
    width: scaledPixels(48),
    height: scaledPixels(48),
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonFocused: {
    borderColor: theme.colors.white,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  backArrowIcon: {
    fontSize: scaledPixels(32),
    color: theme.colors.white,
  },
  episodeInfo: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  episodeNumber: {
    ...theme.textStyles.h2,
    color: theme.colors.white,
    textAlign: 'center',
  },
  seriesName: {
    ...theme.textStyles.body,
    color: theme.colors.white,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  centerButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -33.5,
    marginLeft: -33.5,
    // width: 67,
    // height: 67,
  },
  bottomControls: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    left: 0,
    right: 0,
    padding: scaledPixels(70),
    gap: scaledPixels(42),
  },
  titleText: {
    fontSize: scaledPixels(32),
    fontWeight: '700',
    color: theme.colors.white,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaledPixels(32),
  },
  controlButton: {
    width: scaledPixels(48),
    height: scaledPixels(48),
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ scale: Platform.isTVOS ? 1 : 0.5 }],
  },
  progressBar: {
    flex: 1,
  },
  progressBackground: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.pink,
    borderRadius: 2,
  },
  progressDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.white,
    top: '50%',
    marginTop: -6,
    marginLeft: -6,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  timeText: {
    fontSize: scaledPixels(32),
    fontWeight: '700',
    color: theme.colors.white,
    minWidth: 40,
    textAlign: 'center',
  },
});
