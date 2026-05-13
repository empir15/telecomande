import React from 'react';
import { StyleSheet, View } from 'react-native';
import RemoteButton from './RemoteButton';
import { COLORS, SPACING } from '../theme/theme';
import type { RemoteCommand } from '../types';

interface DirectionalPadProps {
  onPress: (command: RemoteCommand) => void;
}

const DirectionalPad: React.FC<DirectionalPadProps> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      {/* UP */}
      <View style={styles.row}>
        <RemoteButton
          label="▲"
          size={48}
          variant="nav"
          onPress={() => onPress('UP')}
        />
      </View>

      {/* LEFT + OK + RIGHT */}
      <View style={styles.middle}>
        <RemoteButton
          label="◀"
          size={48}
          variant="nav"
          onPress={() => onPress('LEFT')}
        />
        <RemoteButton
          label="OK"
          size={64}
          variant="primary"
          fontSize={16}
          shape="circle"
          onPress={() => onPress('OK')}
        />
        <RemoteButton
          label="▶"
          size={48}
          variant="nav"
          onPress={() => onPress('RIGHT')}
        />
      </View>

      {/* DOWN */}
      <View style={styles.row}>
        <RemoteButton
          label="▼"
          size={48}
          variant="nav"
          onPress={() => onPress('DOWN')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  row: {
    alignItems: 'center',
  },
  middle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
});

export default DirectionalPad;
