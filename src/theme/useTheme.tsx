import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import { lightColors, darkColors, AppColors } from './colors';
import spacing, { SpacingTokens } from './spacing';
import { typography, Typography } from './typography';
import { useThemeStore, ColorScheme } from '../store/themeStore';

type ButtonStyleConfig = {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  labelColor: string;
};

type PillStyleConfig = {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  labelColor: string;
  height: number;
  borderRadius: number;
  paddingHorizontal: number;
  paddingVertical: number;
};

type Theme = {
  colorScheme: ColorScheme;
  setColorScheme: (next: ColorScheme) => void;
  toggleColorScheme: () => void;

  colors: AppColors;
  spacing: SpacingTokens;
  typography: Typography;

  components: {
    button: {
      primary: ButtonStyleConfig;
      secondary: ButtonStyleConfig;
    };
    pill: {
      brandSolid: PillStyleConfig;
      outline: PillStyleConfig;
    };
  };
};

const ThemeContext = createContext<Theme | undefined>(undefined);

const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const colorScheme = useThemeStore(s => s.colorScheme);
  const setColorScheme = useThemeStore(s => s.setColorScheme);
  const toggleColorScheme = useThemeStore(s => s.toggleColorScheme);

  const colors = useMemo(() => {
    return colorScheme === 'dark' ? darkColors : lightColors;
  }, [colorScheme]);

  const buttonVariants: Theme['components']['button'] = useMemo(
    () => ({
      primary: {
        backgroundColor: colors.primary,
        borderColor: 'transparent',
        borderWidth: 0,
        labelColor: colors.white,
      },
      secondary: {
        backgroundColor: colors.card,
        borderColor: colors.grey100,
        borderWidth: 2,
        labelColor: colors.textPrimary,
      },
    }),
    [colors],
  );

  const pillVariants: Theme['components']['pill'] = useMemo(
    () => ({
      brandSolid: {
        height: 22,
        borderRadius: 4,
        paddingHorizontal: spacing.xs,
        paddingVertical: spacing.xxs,
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        borderWidth: 2,
        labelColor: colors.white,
      },
      outline: {
        height: 22,
        borderRadius: 4,
        paddingHorizontal: spacing.xs,
        paddingVertical: spacing.xxs,
        backgroundColor: colors.card,
        borderColor: colors.grey100,
        borderWidth: 2,
        labelColor: colors.textPrimary,
      },
    }),
    [colors],
  );

  const theme: Theme = useMemo(
    () => ({
      colorScheme,
      setColorScheme,
      toggleColorScheme,
      colors,
      spacing,
      typography,
      components: {
        button: buttonVariants,
        pill: pillVariants,
      },
    }),
    [buttonVariants, colorScheme, colors, pillVariants, setColorScheme, toggleColorScheme],
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

const useTheme = (): Theme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export { ThemeProvider, useTheme };
