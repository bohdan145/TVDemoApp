import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  NativeSyntheticEvent,
  NativeFocusEvent,
  Pressable,
  PressableStateCallbackType,
  useTVEventHandler,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { theme } from '../../theme';

export interface FocusableProps {
  children: React.ReactNode;
  onFocus?: () => void;
  onBlur?: () => void;
  onPress?: () => void;
  style?: ViewStyle;
  focusedStyle?: ViewStyle;
  disabled?: boolean;
  scaleOnFocus?: number;
  borderOnFocus?: boolean;
  testID?: string;
}

export const Focusable: React.FC<FocusableProps> = ({
  children,
  onFocus,
  onBlur,
  onPress,
  style,
  focusedStyle: _focusedStyle,
  disabled = false,
  scaleOnFocus = 1.05,
  borderOnFocus = true,
  testID,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isFocusedAnim = useSharedValue(0);
  const viewRef = useRef<View>(null);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      isFocusedAnim.value,
      [0, 1],
      [1, scaleOnFocus],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        {
          scale: withTiming(scale, { duration: theme.focusAnimation.duration }),
        },
      ],
      shadowOpacity: withTiming(isFocusedAnim.value ? 0.8 : 0, {
        duration: theme.focusAnimation.duration,
      }),
    };
  });

  const borderAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      isFocusedAnim.value,
      [0, 1],
      [0.98, 1.02],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        {
          scale: withTiming(scale, { duration: theme.focusAnimation.duration }),
        },
      ],
      opacity: withTiming(isFocusedAnim.value, {
        duration: theme.focusAnimation.duration,
      }),
    };
  });

  const handleFocus = (_e: NativeSyntheticEvent<NativeFocusEvent>) => {
    setIsFocused(true);
    isFocusedAnim.value = 1;
    onFocus?.();
  };

  const handleBlur = (_e: NativeSyntheticEvent<NativeFocusEvent>) => {
    setIsFocused(false);
    isFocusedAnim.value = 0;
    onBlur?.();
  };

  const handlePress = () => {
    if (!disabled) {
      onPress?.();
    }
  };

  // Handle TV remote events (Select button)
  useTVEventHandler((event: any) => {
    if (event.eventType === 'select' && isFocused && !disabled) {
      handlePress();
    }
  });

  return (
    <Animated.View style={[styles.container, style]}>
      {borderOnFocus && (
        <Animated.View
          style={[
            styles.focusBorder,
            borderAnimatedStyle,
            disabled && styles.disabled,
          ]}
          pointerEvents="none"
        />
      )}
      <Animated.View style={[animatedStyle, disabled && styles.disabled]}>
        <Pressable
          ref={viewRef}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onPress={handlePress}
          disabled={disabled}
          style={({ pressed }: PressableStateCallbackType) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
          tvFocusable={true}
          accessible={!disabled}
          accessibilityState={{ disabled }}
          accessibilityRole="button"
          testID={testID}
        >
          {children}
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  focusBorder: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 3,
    borderColor: theme.colors.focus,
    borderRadius: theme.borderRadius.lg,
    shadowColor: theme.colors.focus,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 8,
  },
  pressable: {
    flex: 1,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
});
