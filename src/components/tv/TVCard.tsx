import React, { memo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ViewStyle,
  Pressable,
} from 'react-native';
import { theme } from '../../theme';
import { SpatialNavigationFocusableView } from 'react-tv-space-navigation';
import Animated, { cubicBezier } from 'react-native-reanimated';
import { useContentStore } from '../../store';
import { Item } from '../../types';

export interface TVCardProps {
  item: Item;
  title: string;
  thumbnailUrl?: string;
  duration?: number;
  progress?: number; // 0-1
  comingSoon?: boolean;
  releaseDate?: string;
  onPress?: (item: Item) => void;
  style?: ViewStyle;
  width?: number;
  height?: number;
  isFocused?: boolean;
}

function CardItem({
  item,
  thumbnailUrl,
  progress = 0,
  comingSoon = false,
  onPress,
  style,
  isFocused = false,
  width = theme.cardDimensions.portraitWidth,
  height = theme.cardDimensions.portraitHeight,
}: TVCardProps) {
  const { setActiveItemId } = useContentStore();

  useEffect(() => {
    if (isFocused) {
      setActiveItemId(item.id);
    }
  }, [isFocused, item, setActiveItemId]);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          width,
          transitionProperty: ['transform', 'boxShadow', 'opacity'],
          opacity: isFocused ? 1 : 0.9,
          transform: [{ scale: isFocused ? 1.02 : 0.94 }],
          transitionDuration: 300,
          transitionTimingFunction: cubicBezier(0.64, 0.57, 0.67, 1.53),
          boxShadow: isFocused ? '0 0 0 3px #fff' : '0 0 0 0 #fff',
        },
      ]}
    >
      <Pressable
        onPress={() => onPress?.(item)}
        accessibilityRole="button"
        tvFocusable
      >
        <View style={[styles.thumbnailContainer, { height }]}>
          {thumbnailUrl ? (
            <Image
              onError={({ nativeEvent }) => console.log(nativeEvent)}
              source={{ uri: thumbnailUrl, cache: 'force-cache' }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.thumbnail, styles.placeholder]} />
          )}

          {/* Coming Soon Badge */}
          {comingSoon && (
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>COMING SOON</Text>
            </View>
          )}

          {/* Progress Bar */}
          {!comingSoon && progress > 0 && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBackground}>
                <View
                  style={[styles.progressFill, { width: `${progress * 100}%` }]}
                />
              </View>
            </View>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

export const TVCard: React.FC<TVCardProps> = memo(props => {
  return (
    <SpatialNavigationFocusableView
      onSelect={() => props.onPress?.(props.item)}
    >
      {({ isFocused }) => {
        return <CardItem {...props} isFocused={isFocused} />;
      }}
    </SpatialNavigationFocusableView>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
    zIndex: 10,
  },
  thumbnailContainer: {
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: theme.colors.cardBackground,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    flex: 1,
  },
  placeholder: {
    backgroundColor: theme.colors.cardBackground,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: theme.spacing.sm,
    left: theme.spacing.sm,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  comingSoonText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
  },
  durationBadge: {
    position: 'absolute',
    bottom: theme.spacing.sm,
    right: theme.spacing.sm,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  durationText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.sm,
  },
  progressBackground: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
  },
  infoContainer: {
    paddingHorizontal: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.body,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textPrimary,
  },
  releaseDate: {
    ...theme.textStyles.caption,
    marginTop: 2,
  },
});
