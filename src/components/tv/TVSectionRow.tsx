import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Section, Item } from '../../types';
import { TVCard } from './TVCard';
import { theme } from '../../theme';
import {
  DefaultFocus,
  SpatialNavigationScrollView,
  SpatialNavigationView,
} from 'react-tv-space-navigation';
import { scaledPixels } from '../../utils/scaled-pixels';

export interface TVSectionRowProps {
  section: Section;
  onItemPress?: (itemId?: string) => void;
  style?: ViewStyle;
  testID?: string;
  autoFocus?: boolean;
}

export const TVSectionRow: React.FC<TVSectionRowProps> = ({
  section,
  onItemPress,
  style,
  testID,
  autoFocus = false,
}) => {
  const { title, items } = section;

  const handleItemPress = useCallback(
    (item: Item) => {
      if (!item.comingSoon) {
        onItemPress?.(item.id);
      }
    },
    [onItemPress],
  );

  if (!section.items?.length) {
    return null;
  }

  return (
    <View style={[styles.container, style]} testID={testID}>
      <Text style={styles.title}>{title}</Text>

      <DefaultFocus enable={autoFocus}>
        <SpatialNavigationScrollView
          key={`horizontal-scroll-${section.id}`}
          horizontal={true}
          offsetFromStart={scaledPixels(65)}
          style={styles.scroll}
          contentContainerStyle={styles.contentContainer}
        >
          <SpatialNavigationView style={styles.scroll} direction="horizontal">
            {items.map(item => (
              <TVCard
                key={`${section.id}-${item.id}`}
                item={item}
                title={item.title}
                thumbnailUrl={item.thumbnailUrl}
                duration={item.duration}
                progress={item.progress}
                comingSoon={item.comingSoon}
                releaseDate={item.releaseDate}
                onPress={handleItemPress}
              />
            ))}
          </SpatialNavigationView>
        </SpatialNavigationScrollView>
      </DefaultFocus>
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: { paddingHorizontal: scaledPixels(65) },
  container: {
    height: theme.sizes.rowHeight,
    zIndex: 15,
  },
  scroll: {
    overflow: 'visible',
    zIndex: 15,
  },
  title: {
    ...theme.textStyles.h3,
    paddingLeft: scaledPixels(65),
    marginBottom: theme.spacing.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
  },
});
