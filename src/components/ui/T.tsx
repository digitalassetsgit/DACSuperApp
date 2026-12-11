import { createContext, useContext } from 'react';
import { Platform, Text, type TextProps, type TextStyle } from 'react-native';
import type { FontKind } from '@/config/theme';
import { fontFamily, type Weight } from '@/lib/fonts';

/**
 * The Figma frames carry no letter spacing (it was dropped when the screens
 * were placed as SVG), so tracking is off to match Figma. Flip to true to use
 * the letter spacing values kept on each text.
 */
const APPLY_LETTER_SPACING = true;

/** Android adds extra font padding above and below text, which pushes labels off centre in buttons and rows. */
const ANDROID_TEXT: TextStyle | null = Platform.OS === 'android' ? { includeFontPadding: false, textAlignVertical: 'center' } : null;

/** The screen's font family. DAC screens use Manrope, DiPay screens use DM Sans. */
export const FontContext = createContext<FontKind>('manrope');

type Props = TextProps & {
  /** font size in px, as in the design */
  s?: number;
  /** font weight */
  w?: Weight;
  /** color */
  c?: string;
  /** letter spacing in px */
  ls?: number;
  /** line height as a multiple of the font size (CSS unitless line-height) */
  lh?: number;
  align?: TextStyle['textAlign'];
  upper?: boolean;
  font?: FontKind;
};

/**
 * Text with the design's type settings. Font weight is chosen through the
 * font family (never fontWeight) so web and native render the same face.
 */
export function T({ s = 15, w = 400, c, ls, lh, align, upper, font, style, ...rest }: Props) {
  const ctx = useContext(FontContext);
  const kind = font ?? ctx;
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fontFamily(kind, w),
          fontSize: s,
          color: c,
          letterSpacing: APPLY_LETTER_SPACING ? ls : undefined,
          lineHeight: lh ? Math.round(s * lh * 100) / 100 : undefined,
          textAlign: align,
          textTransform: upper ? 'uppercase' : undefined,
        },
        ANDROID_TEXT,
        style,
      ]}
    />
  );
}
