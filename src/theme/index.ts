import { TextStyle } from 'react-native';
import { scaledPixels } from '../utils/scaled-pixels';

// Color palette - Dark theme for TV
export const colors = {
  // Backgrounds
  background: '#150A35',
  cardBackground: '#1a1a1a',
  overlay: 'rgba(0, 0, 0, 0.7)',

  // Text
  textPrimary: '#ffffff',
  textSecondary: '#b0b0b0',
  textTertiary: '#808080',

  // Accent colors
  accent: '#e50914', // Netflix-style red
  accentSecondary: '#00a8ff',
  pink: '#E91E63', // Pink for progress bars
  focus: '#ffffff',

  // Semantic colors
  success: '#4caf50',
  warning: '#ff9800',
  error: '#f44336',
  info: '#2196f3',

  // Grayscale
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
} as const;

// Typography
export const typography = {
  // Font families
  fontFamily: 'System',

  // Font sizes
  fontSize: {
    xs: scaledPixels(12),
    sm: scaledPixels(14),
    md: scaledPixels(16),
    lg: scaledPixels(18),
    xl: scaledPixels(24),
    xxl: scaledPixels(32),
    xxxl: scaledPixels(40),
  },

  // Font weights
  fontWeight: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

// Spacing
export const spacing = {
  xs: scaledPixels(4),
  sm: scaledPixels(8),
  md: scaledPixels(16),
  lg: scaledPixels(24),
  xl: scaledPixels(32),
  xxl: scaledPixels(48),
  xxxl: scaledPixels(64),
} as const;

// Border radius
export const borderRadius = {
  sm: scaledPixels(4),
  md: scaledPixels(8),
  lg: scaledPixels(12),
  xl: scaledPixels(16),
  full: scaledPixels(9999),
} as const;

// Shadows
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 6.27,
    elevation: 12,
  },
  focus: {
    shadowColor: colors.focus,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 10,
  },
} as const;

// Text styles
export const textStyles = {
  h1: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  } as TextStyle,

  h2: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  } as TextStyle,

  h3: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  } as TextStyle,

  body: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.regular,
    color: colors.textSecondary,
  } as TextStyle,

  caption: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.light,
    color: colors.textTertiary,
  } as TextStyle,
} as const;

// Focus animation defaults
export const focusAnimation = {
  scale: 1.05,
  duration: 200,
} as const;

// Card dimensions
export const cardDimensions = {
  thumbnailWidth: scaledPixels(300),
  thumbnailHeight: scaledPixels(169), // 16:9 aspect ratio
  portraitWidth: scaledPixels(240),
  portraitHeight: scaledPixels(360), // 9:16 aspect ratio
  bannerWidth: scaledPixels(1200),
  bannerHeight: scaledPixels(450), // ~16:9 for banners
} as const;

export const sizes = {
  bannerHeight: scaledPixels(450),
  rowHeight: scaledPixels(450),
};

// Complete theme object
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  textStyles,
  focusAnimation,
  cardDimensions,
  sizes,
} as const;

export type Theme = typeof theme;
