import { useCallback } from 'react';
import { Vibration } from 'react-native';
import { useRemoteStore } from '../store/useRemoteStore';

export function useVibration() {
  const { settings } = useRemoteStore();

  const vibrate = useCallback(
    (pattern: 'light' | 'medium' | 'heavy' = 'light') => {
      if (!settings.vibration) return;
      switch (pattern) {
        case 'light':  Vibration.vibrate(30);  break;
        case 'medium': Vibration.vibrate(60);  break;
        case 'heavy':  Vibration.vibrate(100); break;
      }
    },
    [settings.vibration],
  );

  return { vibrate };
}
