import { NativeModules, Platform } from 'react-native';
import type { IrModuleInterface } from '../types';

const { IrModule } = NativeModules;

/**
 * Bridge TypeScript vers le module Kotlin ConsumerIrManager
 */
const IrNativeModule: IrModuleInterface = {
  hasIrEmitter: (): Promise<boolean> => {
    if (Platform.OS !== 'android') return Promise.resolve(false);
    if (!IrModule) return Promise.resolve(false);
    return IrModule.hasIrEmitter();
  },

  getCarrierFrequencies: () => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.getCarrierFrequencies();
  },

  transmitIr: (frequency: number, pattern: number[]) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.transmitIr(frequency, pattern);
  },

  sendSamsungCommand: (address: number, command: number) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.sendSamsungCommand(address, command);
  },

  sendNECCommand: (address: number, command: number) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.sendNECCommand(address, command);
  },

  sendSonyCommand: (address: number, command: number, bits: number) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.sendSonyCommand(address, command, bits);
  },

  sendCommand: (protocol: string, address: number, command: number) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.sendCommand(protocol, address, command);
  },

  sendRepeatedCommand: (protocol: string, address: number, command: number, repeatCount: number) => {
    if (!IrModule) return Promise.reject(new Error('Module IR non disponible'));
    return IrModule.sendRepeatedCommand(protocol, address, command, repeatCount);
  },
};

export default IrNativeModule;
