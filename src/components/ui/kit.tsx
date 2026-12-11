import { useState, type ReactNode } from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { bg, dac } from '@/config/theme';
import { Icon, type IconName } from './Icon';
import { T } from './T';
import type { Weight } from '@/lib/fonts';

/** Pressable with a light press state. Every tappable element in the app uses it. */
// NativeWind's css-interop wraps Pressable on native and spreads `style` as an object, so a
// function style (`({ pressed }) => ...`) becomes {} there and every Tap lost its background,
// padding, radius and row layout. Keep `style` a plain array and track pressed state ourselves.
export function Tap({ style, children, onPressIn, onPressOut, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      onPressIn={(e) => { setPressed(true); onPressIn?.(e); }}
      onPressOut={(e) => { setPressed(false); onPressOut?.(e); }}
      style={[style, pressed ? { opacity: 0.72 } : null]}
    >
      {children}
    </Pressable>
  );
}

export const Row = ({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) => (
  <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>
);

export const Grow = ({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) => (
  <View style={[{ flex: 1, minWidth: 0 }, style]}>{children}</View>
);

type BtnProps = {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  iconSize?: number;
  iconSw?: number;
  /** icon after the label (chevron) */
  trailing?: IconName;
  variant?: 'navy' | 'green' | 'white' | 'lime' | 'whiteDp';
  style?: StyleProp<ViewStyle>;
  size?: number;
  height?: number;
  radius?: number;
  weight?: Weight;
};

const variants: Record<NonNullable<BtnProps['variant']>, { box: ViewStyle; color: string }> = {
  navy: { box: { backgroundColor: dac.deep }, color: '#FFFFFF' },
  green: { box: { backgroundColor: '#184E45' }, color: '#FFFFFF' },
  white: { box: { backgroundColor: '#FFFFFF', boxShadow: `0px 0px 0px 1px ${dac.dim}` }, color: dac.deep },
  whiteDp: { box: { backgroundColor: '#FFFFFF', boxShadow: '0px 0px 0px 1px #DAE3E1' }, color: '#0F302B' },
  lime: { box: { backgroundImage: bg.lime }, color: '#0F302B' },
};

/** The design's 54px button. */
export function Btn({
  label,
  onPress,
  icon,
  iconSize = 18,
  iconSw = 1.8,
  trailing,
  variant = 'navy',
  style,
  size = 16,
  height = 54,
  radius = 16,
  weight = 700,
}: BtnProps) {
  const v = variants[variant];
  return (
    <Tap
      onPress={onPress}
      accessibilityLabel={label}
      style={[
        {
          height,
          borderRadius: radius,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        },
        v.box,
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={iconSize} sw={iconSw} color={v.color} /> : null}
      <T s={size} w={weight} c={v.color}>
        {label}
      </T>
      {trailing ? <Icon name={trailing} size={18} sw={2.2} color={v.color} /> : null}
    </Tap>
  );
}

/** Small rounded label ("Coming soon", "Live", chips). */
export function Tag({
  label,
  bg: background,
  color,
  ring,
  size = 11,
  px = 9,
  py = 4,
  weight = 600,
  style,
  onPress,
  icon,
}: {
  label: string;
  bg: string;
  color: string;
  ring?: string;
  size?: number;
  px?: number;
  py?: number;
  weight?: Weight;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  icon?: IconName;
}) {
  const box: ViewStyle = {
    backgroundColor: background,
    borderRadius: 99,
    paddingHorizontal: px,
    paddingVertical: py,
    boxShadow: ring ? `0px 0px 0px 1px ${ring}` : undefined,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
  };
  const text = (
    <>
      {icon ? <Icon name={icon} size={13} sw={2} color={color} /> : null}
      <T s={size} w={weight} c={color} ls={0.2} numberOfLines={1}>
        {label}
      </T>
    </>
  );
  return onPress ? (
    <Tap onPress={onPress} style={[box, style]}>
      {text}
    </Tap>
  ) : (
    <View style={[box, style]}>{text}</View>
  );
}

/** "Illustrative Example" label used on sample data. */
/**
 * "Illustrative Example" label. `block` reproduces the design's standalone label line,
 * which sits in a 21px line box (16px body text) with its baseline near the bottom.
 */
export function Ill({ color = dac.soft, style, block = false }: { color?: string; style?: StyleProp<ViewStyle>; block?: boolean }) {
  return (
    <View style={[block ? { height: 21, paddingTop: 5 } : null, style]}>
      <T s={10.5} w={600} ls={0.3} c={color} upper>
        Illustrative Example
      </T>
    </View>
  );
}

/** Round avatar with initials. */
export function Avatar({ init, bg: background = '#184E45', c = '#CBE45D', s = 44 }: { init: string; bg?: string; c?: string; s?: number }) {
  return (
    <View
      style={{
        width: s,
        height: s,
        borderRadius: Math.floor(s / 2),
        backgroundColor: background,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <T s={Math.floor(s * 0.34)} w={700} c={c}>
        {init}
      </T>
    </View>
  );
}

/** Square icon button. */
export function IconBtn({
  icon,
  onPress,
  size = 42,
  radius = 14,
  bg: background = '#FFFFFF',
  ring,
  color,
  iconSize = 20,
  sw = 1.8,
  label,
}: {
  icon: IconName;
  onPress?: () => void;
  size?: number;
  radius?: number;
  bg?: string;
  ring?: string;
  color: string;
  iconSize?: number;
  sw?: number;
  label: string;
}) {
  return (
    <Tap
      onPress={onPress}
      accessibilityLabel={label}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: background,
        boxShadow: ring ? `0px 0px 0px 1px ${ring}` : undefined,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={icon} size={iconSize} sw={sw} color={color} />
    </Tap>
  );
}
