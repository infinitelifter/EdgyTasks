import React from 'react';
import { Platform, Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { useTheme } from '../theme/useTheme';

type Variant =
  | 'display/h1'
  | 'body/highlight'
  | 'body/regular'
  | 'special/tag'
  | 'special/button'
  | 'special/listTitle'
  | 'special/listSubtitle'
  | 'special/initials';

type Props = RNTextProps & {
  variant?: Variant;
  color?: string;
};

const getVariantStyle = (variant: Variant, typography: ReturnType<typeof useTheme>['typography']): TextStyle => {
  const [group, key] = variant.split('/') as ['display' | 'body' | 'special', string];
  const groupStyles = typography[group] as Record<string, TextStyle>;
  return groupStyles[key] ?? {};
};

const Text: React.FC<Props> = ({ variant = 'body/regular', color, style, ...rest }) => {
  const { typography, colors } = useTheme();
  const variantStyle = getVariantStyle(variant, typography);

  const fontFix: TextStyle = Platform.select({
    android: { includeFontPadding: false, textAlignVertical: 'center' },
    ios: { paddingTop: 2 },
    default: {},
  }) as TextStyle;

  const resolvedColor = color ?? colors.textPrimary;

  return <RNText {...rest} style={[variantStyle, fontFix, { color: resolvedColor }, style]} />;
};

export default Text;
