import React from 'react';
import { StyleSheet, View } from 'react-native';
import RemoteButton from './RemoteButton';
import { SPACING } from '../theme/theme';
import type { RemoteCommand } from '../types';

const NUMPAD: Array<{ label: string; cmd: RemoteCommand } | null>[] = [
  [{ label: '1', cmd: 'NUM_1' }, { label: '2', cmd: 'NUM_2' }, { label: '3', cmd: 'NUM_3' }],
  [{ label: '4', cmd: 'NUM_4' }, { label: '5', cmd: 'NUM_5' }, { label: '6', cmd: 'NUM_6' }],
  [{ label: '7', cmd: 'NUM_7' }, { label: '8', cmd: 'NUM_8' }, { label: '9', cmd: 'NUM_9' }],
  [null,                          { label: '0', cmd: 'NUM_0' }, null],
];

interface NumPadProps {
  onPress: (command: RemoteCommand) => void;
}

const NumPad: React.FC<NumPadProps> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      {NUMPAD.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {row.map((item, colIdx) =>
            item ? (
              <RemoteButton
                key={colIdx}
                label={item.label}
                size={52}
                fontSize={18}
                variant="num"
                shape="rounded"
                onPress={() => onPress(item.cmd)}
              />
            ) : (
              <View key={colIdx} style={styles.empty} />
            ),
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: SPACING.sm },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  empty: { width: 52, height: 52 },
});

export default NumPad;
