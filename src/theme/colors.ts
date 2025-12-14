const baseColors = {
  primary: '#FF0022',

  grey100: '#DEDEDE',
  grey200: '#F2F2F2',
  grey300: '#808080',
  grey400: '#404040',
  grey700: '#262626',
  grey900: '#121212',

  white: '#FFFFFF',
  whiteOverlay: '#FFFFFFCC',
  black: '#000000',
  blackOverlay: '#121212CC',

  success: '#46B278',
  successLight: '#72C99A',
};

export type ColorTokens = typeof baseColors;

export interface AppColors extends ColorTokens {
  background: string;
  card: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  overlay: string;
  muted: string;
}

export const lightColors: AppColors = {
  ...baseColors,
  background: baseColors.white,
  card: baseColors.white,
  surface: baseColors.grey200,
  textPrimary: baseColors.black,
  textSecondary: baseColors.grey300,
  border: baseColors.grey100,
  overlay: baseColors.whiteOverlay,
  muted: baseColors.grey300,
};

export const darkColors: AppColors = {
  ...baseColors,
  background: baseColors.grey900,
  card: baseColors.grey700,
  surface: baseColors.grey700,
  textPrimary: baseColors.white,
  textSecondary: baseColors.grey300,
  border: baseColors.grey400,
  overlay: baseColors.blackOverlay,
  muted: baseColors.grey300,
};

export const colors = lightColors;
export default colors;
