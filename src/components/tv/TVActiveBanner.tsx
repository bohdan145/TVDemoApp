import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useContentStore } from '../../store';
import { Stagger } from '../common';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { scaledPixels } from '../../utils/scaled-pixels';

export function TVActiveBanner() {
  const { activeItemId, allVideos } = useContentStore();

  if (!activeItemId || !allVideos[activeItemId]) return null;

  const activeItem = allVideos[activeItemId];

  return (
    <View style={styles.container}>
      <Text style={styles.categoryLabel}>My Drama</Text>
      <Stagger
        entering={() => FadeInDown.duration(900)}
        key={activeItem.id}
        style={styles.contentContainer}
      >
        <Text style={styles.title}>{activeItem.title}</Text>
        <Text style={styles.description}>{activeItem.description}</Text>
      </Stagger>
      <Animated.View style={styles.imageContainer}>
        <Animated.Image
          key={'image-' + activeItem.id}
          entering={FadeIn.duration(500)}
          style={styles.image}
          resizeMode="cover"
          source={{ uri: activeItem.thumbnailUrl }}
        />
        <View style={styles.radialGradient} />
        <View style={styles.bottomGradient} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: scaledPixels(65),
    paddingVertical: scaledPixels(55),
    gap: scaledPixels(40),
    overflow: 'visible',
  },
  categoryLabel: {
    fontSize: scaledPixels(34),
    color: '#fff',
    fontWeight: '700',
  },
  contentContainer: {
    gap: 15,
    maxWidth: '45%',
  },
  title: {
    fontSize: scaledPixels(32),
    color: '#fff',
    fontWeight: '700',
  },
  description: {
    fontSize: scaledPixels(24),
    color: '#fff',
    fontWeight: '400',
  },
  imageContainer: {
    width: scaledPixels(1000),
    height: scaledPixels(500),
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 5,
  },
  image: {
    flex: 1,
  },
  radialGradient: {
    ...StyleSheet.absoluteFill,
    experimental_backgroundImage:
      'radial-gradient(circle farthest-side at right top, rgba(0, 0, 0, 0) 50%, #150A35 100%)',
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: scaledPixels(100),
    bottom: 0,
    experimental_backgroundImage:
      'linear-gradient(0deg, #150A35 ,rgba(0, 0, 0, 0))',
  },
});
