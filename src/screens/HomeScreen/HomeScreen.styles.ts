import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
import { scaledPixels } from '../../utils/scaled-pixels';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  bannerSection: {
    height: theme.sizes.bannerHeight,
  },
  rightGradient: {
    position: 'absolute',
    bottom: 0,
    zIndex: 15,
    top: 0,
    width: scaledPixels(65),
    experimental_backgroundImage:
      'linear-gradient(90deg, #150A35 0%,rgba(0, 0, 0, 0)) 0%',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    zIndex: 15,
    left: 0,
    right: 0,
    height: scaledPixels(120),
    experimental_backgroundImage:
      'linear-gradient(0deg, #150A35 0%,rgba(0, 0, 0, 0)) 0%',
  },
  container: {
    zIndex: 10,
  },
  contentContainer: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    ...theme.textStyles.h3,
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: theme.spacing.xxl,
  },
  errorTitle: {
    ...theme.textStyles.h2,
    marginBottom: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  errorText: {
    ...theme.textStyles.body,
    textAlign: 'center',
    color: theme.colors.textSecondary,
  },
  errorButtons: {
    flexDirection: 'row',
    marginTop: theme.spacing.xl,
  },
  footer: {
    height: theme.sizes.bannerHeight,
  },
});
