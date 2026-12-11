import { Image } from 'expo-image';

const DAC_MARK = require('@assets/design/dac-mark.webp');
const DIPAY_WORD_LIGHT = require('@assets/design/dipay-wordmark-light.svg');
const DIPAY_WORD_DARK = require('@assets/design/dipay-wordmark-dark.svg');
const DIPAY_MARK_LIGHT = require('@assets/design/dipay-mark-light.svg');
const DIPAY_MARK_DARK = require('@assets/design/dipay-mark-dark.svg');

/** DAC mark, sized by width like the design (natural ratio 256 x 222). */
export function DacMark({ w = 44 }: { w?: number }) {
  return <Image source={DAC_MARK} style={{ width: w, height: (w * 222) / 256 }} contentFit="contain" />;
}

/** DiPay.Ai wordmark, sized by height (natural ratio 3049 x 698). */
export function DipayWord({ h = 26, onDark = false }: { h?: number; onDark?: boolean }) {
  return (
    <Image
      source={onDark ? DIPAY_WORD_DARK : DIPAY_WORD_LIGHT}
      style={{ height: h, width: (h * 3049) / 698 }}
      contentFit="contain"
    />
  );
}

/** DiPay mark, sized by height (natural ratio 727 x 689). */
export function DipayMark({ h = 24, onDark = false }: { h?: number; onDark?: boolean }) {
  return (
    <Image
      source={onDark ? DIPAY_MARK_DARK : DIPAY_MARK_LIGHT}
      style={{ height: h, width: (h * 727) / 689 }}
      contentFit="contain"
    />
  );
}
