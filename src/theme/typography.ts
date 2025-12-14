import { TextStyle, Platform } from 'react-native';

const androidFontFix: TextStyle = Platform.select({
  android: { includeFontPadding: false, textAlignVertical: 'center' },
  default: {},
}) as TextStyle;

const baseText: TextStyle = {
  fontFamily: 'ObjektivMk1-Regular',
  ...androidFontFix,
};

export const typography = {
  display: {
    h1: {
      ...baseText,
      fontFamily: 'ObjektivMk1-Bold',
      fontSize: 28,
      lineHeight: 34,
    },
  },
  body: {
    highlight: {
      ...baseText,
      fontFamily: 'ObjektivMk1-Bold',
      fontSize: 18,
      lineHeight: 24,
    },
    regular: {
      ...baseText,
      fontFamily: 'ObjektivMk1-Regular',
      fontSize: 16,
      lineHeight: 22,
    },
  },
  special: {
    tag: {
      ...baseText,
      fontFamily: 'ObjektivMk1-XBold',
      fontSize: 12,
      lineHeight: 12,
      textTransform: 'uppercase',
      letterSpacing: 1.8,
    },
    button: {
      ...baseText,
      fontFamily: 'ObjektivMk1-XBold',
      fontSize: 12,
      lineHeight: 12,
      textTransform: 'uppercase',
      letterSpacing: 1.8,
    },
    listTitle: {
      ...baseText,
      fontFamily: 'ObjektivMk1-Bold',
      fontSize: 14,
      lineHeight: 14,
    },
    listSubtitle: {
      ...baseText,
      fontFamily: 'ObjektivMk1-Medium',
      fontSize: 14,
      lineHeight: 14,
    },
    initials: {
      ...baseText,
      fontFamily: 'ObjektivMk1-XBold',
      fontSize: 12,
      lineHeight: 12,
      letterSpacing: 1.2,
      textAlign: 'center',
    },
  },
};

export type Typography = typeof typography;
