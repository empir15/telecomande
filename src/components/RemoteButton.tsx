import React, { useCallback, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/theme';
import { useVibration } from '../hooks/useVibration';

interface RemoteButtonProps {
  label: string;
  icon?: string;
  onPress?: () => void;
  color?: string;
  glowColor?: string;
  size?: number;
  fontSize?: number;
  shape?: 'circle' | 'rounded' | 'square';
  disabled?: boolean;
  style?: object;
  textStyle?: object;
  variant?: 'primary' | 'secondary' | 'power' | 'nav' | 'num' | 'color';
}

const RemoteButton: React.FC<RemoteButtonProps> = ({
  label,
  icon,
  onPress,
  color,
  glowColor,
  size = 52,
  fontSize = 14,
  shape = 'circle',
  disabled = false,
  style,
  textStyle,
  variant = 'secondary',
}) => {
  const { vibrate } = useVibration();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.88,
        useNativeDriver: true,
        speed: 50,
        bounciness: 4,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.8,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handlePressOut = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 30,
        bounciness: 8,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handlePress = useCallback(() => {
    vibrate('light');
    onPress?.();
  }, [vibrate, onPress]);

  const getBgColor = () => {
    if (color) return color;
    switch (variant) {
      case 'power':   return COLORS.btnPower;
      case 'primary': return COLORS.btnPrimary;
      case 'nav':     return COLORS.btnNav;
      case 'num':     return COLORS.btnNum;
      case 'color':   return color || COLORS.btnPrimary;
      default:        return COLORS.btnSecondary;
    }
  };

  const getGlow = () => {
    if (glowColor) return SHADOWS.glow(glowColor);
    switch (variant) {
      case 'power':   return SHADOWS.glow(COLORS.btnPowerGlow);
      case 'primary': return SHADOWS.glow(COLORS.btnPrimaryGlow);
      default:        return {};
    }
  };

  const borderRadius =
    shape === 'circle' ? size / 2 :
    shape === 'rounded' ? RADIUS.lg : RADIUS.sm;

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
        style,
      ]}>
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={1}
        style={[
          styles.btn,
          {
            width: size,
            height: size,
            borderRadius,
            backgroundColor: getBgColor(),
            opacity: disabled ? 0.4 : 1,
          },
          getGlow(),
        ]}>
        <Text style={[styles.label, { fontSize }, textStyle]}>
          {icon ?? label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  label: {
    color: COLORS.onBackground,
    fontWeight: TYPOGRAPHY.weight.semiBold,
    textAlign: 'center',
  },
});

export default RemoteButton;
