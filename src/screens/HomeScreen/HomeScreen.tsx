import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useContentStore } from '../../store';
import { useGetRemoteConfig } from '../../hooks';
import { theme } from '../../theme';
import { SpatialNavigationRoot } from 'react-tv-space-navigation';
import { TVActiveBanner } from '../../components/tv/TVActiveBanner';
import { MainTVGrid } from '../../components';
import { styles } from './HomeScreen.styles';

export function HomeScreen() {
  const { sections, isLoading, error } = useContentStore();
  const isFocused = useIsFocused();

  // Fetch home content from Firebase Remote Config
  useGetRemoteConfig();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error && sections.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Oops!</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SpatialNavigationRoot isActive={isFocused}>
      <View style={styles.root} focusable>
        <View style={styles.bannerSection}>
          <TVActiveBanner />
        </View>
        <MainTVGrid sections={sections} />
      </View>
      <View style={styles.rightGradient} />
      <View style={styles.bottomGradient} />
    </SpatialNavigationRoot>
  );
}
