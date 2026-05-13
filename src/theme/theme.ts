// Thème Material Design 3 — Mode sombre premium
export const COLORS = {
  // Primaires
  primary: '#6C63FF',
  primaryVariant: '#5A54D4',
  primaryLight: '#8B84FF',
  onPrimary: '#FFFFFF',

  // Secondaires
  secondary: '#03DAC6',
  secondaryVariant: '#018786',
  onSecondary: '#000000',

  // Surfaces
  background: '#0A0A14',
  surface: '#12121F',
  surfaceVariant: '#1C1C2E',
  surfaceElevated: '#1E1E30',
  surfaceCard: '#16162A',

  // Erreurs
  error: '#CF6679',
  onError: '#000000',

  // Textes
  onBackground: '#E6E1E5',
  onSurface: '#CAC4D0',
  onSurfaceVariant: '#938F99',
  outline: '#49454F',
  outlineVariant: '#2A2A3E',

  // Boutons télécommande
  btnPower: '#FF4B4B',
  btnPowerGlow: 'rgba(255,75,75,0.4)',
  btnPrimary: '#6C63FF',
  btnPrimaryGlow: 'rgba(108,99,255,0.3)',
  btnSecondary: '#1E1E30',
  btnNav: '#252540',
  btnNavActive: '#3A3A5C',
  btnNum: '#1A1A2E',
  btnNumBorder: '#2A2A4A',

  // Couleurs fonctions
  red: '#F44336',
  green: '#4CAF50',
  yellow: '#FFC107',
  blue: '#2196F3',

  // Gradients
  gradientStart: '#0D0D1A',
  gradientEnd: '#1A1A2E',

  // Overlay
  overlay: 'rgba(0,0,0,0.6)',
  glassBackground: 'rgba(255,255,255,0.05)',
  glassBorder: 'rgba(255,255,255,0.1)',

  // Canal+
  canalPlus: '#0099CC',
  canalPlusLight: '#00BFFF',

  // Status
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',

  // Mode clair
  light: {
    background: '#F6F4FF',
    surface: '#FFFFFF',
    surfaceVariant: '#F0EEFF',
    onBackground: '#1C1B1F',
    onSurface: '#49454F',
    btnSecondary: '#EEE8FF',
    btnNav: '#E0DAFB',
  },
};

export const TYPOGRAPHY = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  size: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 22,
    xxxl: 28,
    display: 36,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  }),
};

export const BUTTON_SIZES = {
  sm: { size: 40, fontSize: 12, iconSize: 16 },
  md: { size: 52, fontSize: 14, iconSize: 20 },
  lg: { size: 64, fontSize: 16, iconSize: 24 },
  xl: { size: 80, fontSize: 18, iconSize: 28 },
};
