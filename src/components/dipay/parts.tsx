import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { router } from 'expo-router';
import { bg, dp, shadow } from '@/config/theme';
import { DacMark, DipayWord } from '@/components/ui/Brand';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Grow, IconBtn, Ill, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import type { Weight } from '@/lib/fonts';

/** DiPay top bar: Platforms chip (back to the DAC hub), wordmark, bell. */
export function DipayHeader({ dark = false }: { dark?: boolean }) {
  const chipBg = dark ? 'rgba(255,255,255,0.08)' : '#FFFFFF';
  const chipC = dark ? '#DAE3E1' : '#38675F';
  const ring = dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,78,69,0.10)';
  return (
    <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 16 }}>
      <Tap
        accessibilityLabel="Back to DAC platforms"
        onPress={() => router.navigate('/platforms')}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          backgroundColor: chipBg,
          boxShadow: shadow.ring(ring),
          borderRadius: 99,
          height: 34,
          paddingLeft: 6,
          paddingRight: 12,
        }}
      >
        <Icon name="back" size={16} sw={2.2} color={chipC} />
        <DacMark w={16} />
        <T s={12.5} w={600} c={chipC}>
          Platforms
        </T>
      </Tap>
      <DipayWord h={22} onDark={dark} />
      <IconBtn
        label="Inbox"
        icon="bell"
        iconSize={18}
        size={38}
        radius={12}
        bg={chipBg}
        ring={ring}
        color={chipC}
        onPress={() => router.navigate('/dipay/inbox')}
      />
    </Row>
  );
}

/** Back button, centered title, spacer. */
export function BackTitle({
  title,
  dark = false,
  right,
  onBack,
}: {
  title: string;
  dark?: boolean;
  right?: ReactNode;
  onBack?: () => void;
}) {
  const c = dark ? '#F6F8F8' : '#0F302B';
  return (
    <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 16 }}>
      <IconBtn
        label="Back"
        icon="back"
        sw={2}
        size={40}
        radius={13}
        bg={dark ? 'rgba(255,255,255,0.08)' : '#FFFFFF'}
        ring="rgba(24,78,69,0.08)"
        color={c}
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.navigate('/dipay')))}
      />
      <T s={17} w={700} c={c}>
        {title}
      </T>
      <View style={{ width: 40 }}>{right}</View>
    </Row>
  );
}

/** Large page title with icon buttons (Activity, Inbox, Profile). */
export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 20 }}>
      <T s={24} w={700} c={dp.ink}>
        {title}
      </T>
      <Row style={{ gap: 8 }}>{children}</Row>
    </Row>
  );
}

export function SmallIconBtn({ icon, label, onPress, iconSize = 19 }: { icon: IconName; label: string; onPress?: () => void; iconSize?: number }) {
  return <IconBtn label={label} icon={icon} size={40} radius={14} ring={dp.line} color={dp.ink} iconSize={iconSize} onPress={onPress} />;
}

/** White card with the soft green shadow. */
export function Card({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return <View style={[{ backgroundColor: '#FFFFFF', borderRadius: 20, boxShadow: shadow.card }, style]}>{children}</View>;
}

/** Section title with an optional right side. */
export function Section({ title, right, style, color = dp.ink }: { title: string; right?: ReactNode; style?: StyleProp<ViewStyle>; color?: string }) {
  return (
    <Row style={[{ justifyContent: 'space-between' }, style]}>
      <T s={17} w={700} c={color}>
        {title}
      </T>
      {right}
    </Row>
  );
}

/** Uppercase group label ("THIS WEEK", "RECEIPTS"). */
export function GroupLabel({ label, right, style }: { label: string; right?: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <Row style={[{ justifyContent: 'space-between' }, style]}>
      <T s={13} w={700} c={dp.muted} ls={0.4}>
        {label}
      </T>
      {right}
    </Row>
  );
}

export const IllDp = Ill;

/** One list row inside a card. Rows after the first get a top border. */
export function ListRow({
  first,
  children,
  onPress,
  borderColor = dp.line,
  style,
}: {
  first?: boolean;
  children: ReactNode;
  onPress?: () => void;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const box: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderTopWidth: first ? 0 : 1,
    borderTopColor: borderColor,
  };
  return onPress ? (
    <Tap onPress={onPress} style={[box, style]}>
      {children}
    </Tap>
  ) : (
    <View style={[box, style]}>{children}</View>
  );
}

/** 40px rounded square behind a row icon. */
export function RowIcon({ icon, bg: background, color = dp.green, size = 40, iconSize = 18, sw = 1.8 }: { icon: IconName; bg: string; color?: string; size?: number; iconSize?: number; sw?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: 12, backgroundColor: background, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={iconSize} sw={sw} color={color} />
    </View>
  );
}

/** Title and subtitle stack used in rows. */
export function TwoLine({ title, sub, titleColor = dp.ink, subColor = dp.muted, weight = 600, size = 15, gap = 2, subLines = 1 }: { title: string; sub?: string; titleColor?: string; subColor?: string; weight?: Weight; size?: number; gap?: number; subLines?: number }) {
  return (
    <Grow>
      <T s={size} w={weight} c={titleColor} numberOfLines={1}>
        {title}
      </T>
      {sub ? (
        <T s={12.5} c={subColor} style={{ marginTop: gap }} numberOfLines={subLines}>
          {sub}
        </T>
      ) : null}
    </Grow>
  );
}

/** Label and value row used on review, receipt and payment details. */
export function Kv({ k, v, bold = false }: { k: string; v: string; bold?: boolean }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 13, borderTopWidth: 1, borderTopColor: dp.line }}>
      <T s={14.5} c={dp.muted}>
        {k}
      </T>
      <T s={14.5} w={bold ? 700 : 600} c={dp.ink}>
        {v}
      </T>
    </Row>
  );
}

/** Two option segmented control (Scan / My code, Add money / Cash out). */
export function Seg({ a, b, on, onChange, dark = false }: { a: string; b: string; on: 0 | 1; onChange: (i: 0 | 1) => void; dark?: boolean }) {
  return (
    <Row style={{ padding: 4, borderRadius: 14, backgroundColor: dark ? 'rgba(255,255,255,0.1)' : dp.g100, gap: 4 }}>
      {[a, b].map((t, k) => {
        const active = k === on;
        return (
          <Tap
            key={t}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(k as 0 | 1)}
            style={[
              { flex: 1, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
              active ? { backgroundColor: '#FFFFFF', boxShadow: '0px 2px 8px rgba(0,0,0,0.08)' } : null,
            ]}
          >
            <T s={14} w={600} c={active ? dp.ink : dark ? '#DAE3E1' : dp.muted}>
              {t}
            </T>
          </Tap>
        );
      })}
    </Row>
  );
}

/** USD / USDC / USDT selector. */
export function CurrencySeg<C extends string>({ items, on, onChange }: { items: readonly C[]; on: C; onChange: (c: C) => void }) {
  return (
    <Row style={{ padding: 4, borderRadius: 14, backgroundColor: dp.g100, gap: 4 }}>
      {items.map((t) => {
        const active = t === on;
        return (
          <Tap
            key={t}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(t)}
            style={[
              { flex: 1, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
              active ? { backgroundColor: dp.green } : null,
            ]}
          >
            <T s={13.5} w={700} c={active ? '#FFFFFF' : dp.muted}>
              {t}
            </T>
          </Tap>
        );
      })}
    </Row>
  );
}

/** Radio circle. */
export function Radio({ on }: { on: boolean }) {
  return (
    <View
      style={
        on
          ? { width: 22, height: 22, borderRadius: 11, backgroundColor: dp.green, alignItems: 'center', justifyContent: 'center' }
          : { width: 22, height: 22, borderRadius: 11, boxShadow: 'inset 0px 0px 0px 1.5px #DAE3E1' }
      }
    >
      {on ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFFFFF' }} /> : null}
    </View>
  );
}

/** Switch drawn like the design. */
export function Toggle({ on, onChange, label }: { on: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <Tap
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      onPress={() => onChange?.(!on)}
      style={{ width: 46, height: 28, borderRadius: 14, backgroundColor: on ? dp.green : dp.g200 }}
    >
      <View style={[{ position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFFFFF' }, on ? { right: 3 } : { left: 3 }]} />
    </Tap>
  );
}

/** Settings row (Profile, Security). */
export function SetRow({
  icon,
  title,
  sub,
  right,
  first,
  onPress,
}: {
  icon: IconName;
  title: string;
  sub?: string;
  right?: ReactNode | null;
  first?: boolean;
  onPress?: () => void;
}) {
  return (
    <ListRow first={first} onPress={onPress}>
      <RowIcon icon={icon} bg={dp.g100} size={38} />
      <TwoLine title={title} sub={sub} />
      {right === undefined ? <Icon name="chev" size={18} color={dp.mist} /> : right}
    </ListRow>
  );
}

/** Pale notice box with a shield icon. */
export function Notice({ text, tint = dp.limeTint, color = dp.green, style }: { text: string; tint?: string; color?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Row style={[{ gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: tint, alignItems: 'center' }, style]}>
      <Icon name="shield" size={18} color={color} />
      <Grow>
        <T s={12.5} lh={1.45} c={color}>
          {text}
        </T>
      </Grow>
    </Row>
  );
}

/** Lime circular badge used on the receipt. */
export function LimeCircle({ size, children, style }: { size: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundImage: bg.lime, alignItems: 'center', justifyContent: 'center' }, style]}>
      {children}
    </View>
  );
}

export type KeyDef = { key: string; label?: string; icon?: IconName; iconSize?: number; color?: string; weight?: Weight };

/** Number pad used for amounts and the PIN. */
export function Keypad({
  keys,
  onKey,
  rowHeight,
  size = 26,
  style,
}: {
  keys: KeyDef[];
  onKey: (key: string) => void;
  rowHeight: number;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ flexDirection: 'row', flexWrap: 'wrap' }, style]}>
      {keys.map((k) => (
        <Tap
          key={k.key}
          accessibilityLabel={k.key === 'back' ? 'Delete' : k.key === 'face' ? 'Use Face ID' : k.key}
          onPress={() => onKey(k.key)}
          style={{ width: '33.3333%', height: rowHeight, alignItems: 'center', justifyContent: 'center' }}
        >
          {k.icon ? (
            <Icon name={k.icon} size={k.iconSize ?? 24} sw={k.key === 'face' ? 1.8 : 2} color={k.color ?? dp.ink} />
          ) : (
            <T s={size} w={k.weight ?? 500} c={dp.ink}>
              {k.label ?? k.key}
            </T>
          )}
        </Tap>
      ))}
    </View>
  );
}

/** Pill with a light ring ("USD balance $4,820.50"). */
export function Pill({ text }: { text: string }) {
  return (
    <View style={{ alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: 99, paddingVertical: 6, paddingHorizontal: 12, boxShadow: shadow.ring(dp.line) }}>
      <T s={12.5} c={dp.g600}>
        {text}
      </T>
    </View>
  );
}
