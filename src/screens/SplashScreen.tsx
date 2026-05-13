import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { useRemoteStore } from '../store/useRemoteStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const { loadData } = useRemoteStore();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, bounciness: 10 }),
    ]).start();

    const init = async () => {
      await loadData();
      setTimeout(() => {
        Animated.timing(fadeAnim, { toValue: 0, duration: 400, useNativeDriver: true }).start(() =>
          navigation.replace('DeviceList'),
        );
      }, 1800);
    };
    init();
  }, [fadeAnim, scaleAnim, loadData, navigation]);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
        <Text style={styles.icon}>📡</Text>
        <Text style={styles.title}>TélécommandeTV</Text>
        <Text style={styles.subtitle}>Contrôle universel IR</Text>
      </Animated.View>
      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Text style={styles.footerText}>© 2025 TelecommandeTV</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 72, textAlign: 'center', marginBottom: 16 },
  title: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.display,
    fontWeight: TYPOGRAPHY.weight.extraBold,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.size.lg,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 32,
  },
  footerText: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
  },
});

export default SplashScreen;
