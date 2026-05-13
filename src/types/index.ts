// ============================================================
// Types TypeScript pour TelecommandeTV
// ============================================================

// ─── Protocoles IR ───────────────────────────────────────────
export type IrProtocol = 
  | 'NEC' 
  | 'SAMSUNG' 
  | 'SONY' 
  | 'SONY20' 
  | 'LG' 
  | 'TCL' 
  | 'PHILIPS' 
  | 'CANAL' 
  | 'XIAOMI'
  | 'PANASONIC'
  | 'SHARP'
  | 'HISENSE'
  | 'RAW';

// ─── Catégories d'appareils ──────────────────────────────────
export type DeviceCategory = 
  | 'TV' 
  | 'DECODER' 
  | 'AC' 
  | 'BOX' 
  | 'DVD' 
  | 'AUDIO' 
  | 'PROJECTOR'
  | 'OTHER';

// ─── Code IR individuel ──────────────────────────────────────
export interface IrCode {
  address: number;
  command: number;
  protocol: IrProtocol;
  rawPattern?: number[];  // Pour mode RAW
}

// ─── Commandes disponibles ───────────────────────────────────
export type RemoteCommand = 
  | 'POWER'
  | 'VOLUME_UP'
  | 'VOLUME_DOWN'
  | 'MUTE'
  | 'CHANNEL_UP'
  | 'CHANNEL_DOWN'
  | 'NUM_0' | 'NUM_1' | 'NUM_2' | 'NUM_3' | 'NUM_4'
  | 'NUM_5' | 'NUM_6' | 'NUM_7' | 'NUM_8' | 'NUM_9'
  | 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'
  | 'OK' | 'BACK' | 'HOME' | 'MENU'
  | 'INFO' | 'GUIDE' | 'SOURCE' | 'LIST'
  | 'RED' | 'GREEN' | 'YELLOW' | 'BLUE'
  | 'PLAY' | 'PAUSE' | 'STOP' | 'RECORD'
  | 'FORWARD' | 'REWIND' | 'NEXT' | 'PREV'
  | 'SUBTITLE' | 'AUDIO' | 'TELETEXT'
  | 'SETTINGS' | 'SLEEP'
  // Canal+ spécifique
  | 'CANAL_PLUS' | 'CANAL_SAT' | 'BOUQUET'
  | 'CANAL_HOME' | 'CANAL_VOD' | 'CANAL_GUIDE';

// ─── Profil de télécommande ──────────────────────────────────
export interface RemoteProfile {
  id: string;
  name: string;
  brand: string;
  model?: string;
  category: DeviceCategory;
  protocol: IrProtocol;
  codes: Partial<Record<RemoteCommand, IrCode>>;
  createdAt: number;
  updatedAt: number;
  isFavorite: boolean;
  color?: string;   // Couleur personnalisée
  icon?: string;    // Icône personnalisée
}

// ─── Marque TV ───────────────────────────────────────────────
export interface TvBrand {
  id: string;
  name: string;
  logo?: string;
  category: DeviceCategory;
  protocol: IrProtocol;
  models?: TvModel[];
}

export interface TvModel {
  id: string;
  name: string;
  year?: number;
  codes: Partial<Record<RemoteCommand, IrCode>>;
}

// ─── Entrée d'historique ─────────────────────────────────────
export interface HistoryEntry {
  id: string;
  remoteId: string;
  remoteName: string;
  command: RemoteCommand;
  timestamp: number;
  success: boolean;
}

// ─── État de l'app ───────────────────────────────────────────
export interface AppSettings {
  theme: 'dark' | 'light' | 'auto';
  vibration: boolean;
  sound: boolean;
  language: 'fr' | 'en';
  defaultRemoteId?: string;
  buttonSize: 'small' | 'medium' | 'large';
}

// ─── Navigation ──────────────────────────────────────────────
export type RootStackParamList = {
  Splash: undefined;
  DeviceList: undefined;
  Home: { remoteId: string };
  AddRemote: undefined;
  BrandSelect: { category: DeviceCategory };
  TestIR: { remoteId: string };
  Settings: undefined;
};

// ─── Props bouton télécommande ───────────────────────────────
export interface RemoteButtonProps {
  command: RemoteCommand;
  label: string;
  icon?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'rounded' | 'square';
  onPress?: () => void;
  disabled?: boolean;
  style?: object;
}

// ─── Résultat module IR natif ────────────────────────────────
export interface IrFrequencyRange {
  minFrequency: number;
  maxFrequency: number;
}

export interface IrModuleInterface {
  hasIrEmitter(): Promise<boolean>;
  getCarrierFrequencies(): Promise<IrFrequencyRange[]>;
  transmitIr(frequency: number, pattern: number[]): Promise<boolean>;
  sendSamsungCommand(address: number, command: number): Promise<boolean>;
  sendNECCommand(address: number, command: number): Promise<boolean>;
  sendSonyCommand(address: number, command: number, bits: number): Promise<boolean>;
  sendCommand(protocol: string, address: number, command: number): Promise<boolean>;
  sendRepeatedCommand(protocol: string, address: number, command: number, repeatCount: number): Promise<boolean>;
}
