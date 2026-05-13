import { useCallback, useEffect, useState } from 'react';
import IrNativeModule from '../native/IrModule';
import { useRemoteStore } from '../store/useRemoteStore';
import type { RemoteCommand, RemoteProfile } from '../types';
import { IR_CODES_BY_BRAND } from '../constants/irCodes';

export function useIR() {
  const [hasIr, setHasIr] = useState<boolean | null>(null);
  const [isSending, setIsSending] = useState(false);
  const { addHistoryEntry } = useRemoteStore();

  useEffect(() => {
    IrNativeModule.hasIrEmitter().then(setHasIr).catch(() => setHasIr(false));
  }, []);

  const sendCommand = useCallback(
    async (remote: RemoteProfile, command: RemoteCommand): Promise<boolean> => {
      if (!hasIr) return false;
      if (isSending) return false;

      setIsSending(true);
      let success = false;

      try {
        // Chercher le code dans le profil de la télécommande
        const irCode = remote.codes[command];

        if (irCode) {
          await IrNativeModule.sendCommand(irCode.protocol, irCode.address, irCode.command);
          success = true;
        } else {
          // Fallback : chercher dans la DB par brand
          const brandCodes = IR_CODES_BY_BRAND[remote.brand.toUpperCase()];
          const fallbackCode = brandCodes?.[command];
          if (fallbackCode) {
            await IrNativeModule.sendCommand(
              fallbackCode.protocol,
              fallbackCode.address,
              fallbackCode.command,
            );
            success = true;
          }
        }

        // Enregistrer dans l'historique
        await addHistoryEntry({
          id: `${Date.now()}-${Math.random()}`,
          remoteId: remote.id,
          remoteName: remote.name,
          command,
          timestamp: Date.now(),
          success,
        });
      } catch (e) {
        console.warn('[useIR] Erreur envoi IR:', e);
        success = false;
      } finally {
        setIsSending(false);
      }

      return success;
    },
    [hasIr, isSending, addHistoryEntry],
  );

  const sendRaw = useCallback(
    async (frequency: number, pattern: number[]): Promise<boolean> => {
      if (!hasIr) return false;
      try {
        await IrNativeModule.transmitIr(frequency, pattern);
        return true;
      } catch {
        return false;
      }
    },
    [hasIr],
  );

  return { hasIr, isSending, sendCommand, sendRaw };
}
