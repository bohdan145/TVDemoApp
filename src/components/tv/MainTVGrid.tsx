import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { SpatialNavigationScrollView } from 'react-tv-space-navigation';
import { scaledPixels } from '../../utils/scaled-pixels';
import { Stagger } from '../common';
import { TVSectionRow } from './TVSectionRow';
import { Section } from '../../types';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  PlayerScreen: undefined;
};

import { theme } from '../../theme';
import { ContinueWatchingSection } from './ContinueWatchingSection';

interface MainTVGridProps {
  sections: Section[];
}

export function MainTVGrid({ sections }: MainTVGridProps) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleItemPress = useCallback(
    (itemId?: string) => {
      if (itemId) {
        navigation.navigate('PlayerScreen');
      }
    },
    [navigation],
  );

  return (
    <SpatialNavigationScrollView
      offsetFromStart={scaledPixels(100)}
      style={styles.container}
    >
      <Stagger initialEnteringDelay={200} stagger={100}>
        {sections.map((section, index) => (
          <TVSectionRow
            autoFocus={index === 0}
            key={`section-${section.id}-${section.order}`}
            section={section}
            onItemPress={handleItemPress}
          />
        ))}
        <ContinueWatchingSection onItemPress={handleItemPress} />
      </Stagger>
      <View style={styles.footer} pointerEvents="none" />
    </SpatialNavigationScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
  },
  footer: {
    height: theme.sizes.bannerHeight,
  },
});
