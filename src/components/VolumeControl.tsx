import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import RemoteButton from './RemoteButton';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme/theme';
import type { RemoteCommand } from '../types';

interface VolumeControlProps {
  onPress: (command: RemoteCommand) => void;
}

const VolumeControl: React.FC<VolumeControlProps> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      {/* Volume */}
      <View style={styles.group}>
        <Text style={styles.label}>VOL</Text>
        <RemoteButton label="+" size={44} variant="primary" onPress={() => onPress('VOLUME_UP')} />
        <RemoteButton label="🔇" size={36} variant="secondary" fontSize={16} onPress={() => onPress('MUTE')} />
        <RemoteButton label="−" size={44} variant="primary" onPress={() => onPress('VOLUME_DOWN')} />
      </View>

      {/* Séparateur */}
      <View style={styles.divider} />

      {/* Chaînes */}
      <View style={styles.group}>
        <Text style={styles.label}>CH</Text>
        <RemoteButton label="+" size={44} variant="secondary" onPress={() => onPress('CHANNEL_UP')} />
        <View style={styles.spacer} />
        <RemoteButton label="−" size={44} variant="secondary" onPress={() => onPress('CHANNEL_DOWN')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xl,
  },
  group: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  label: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    letterSpacing: 1.5,
    marginBottom: SPACING.xs,
  },
  divider: {
    width: 1,
    height: 100,
    backgroundColor: COLORS.outlineVariant,
  },
  spacer: { height: 36 },
});

export default VolumeControl;
