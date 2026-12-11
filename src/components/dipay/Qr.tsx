import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { DipayMark } from '@/components/ui/Brand';
import { QR_ADDRESS_PATH, QR_PAY_PATH } from './qrPaths';

/** Sample QR graphic from the design, drawn as vector modules. */
export function QrGraphic({ kind, color = '#0F302B' }: { kind: 'pay' | 'address'; color?: string }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 29 29" preserveAspectRatio="xMidYMid meet">
      <Path d={kind === 'pay' ? QR_PAY_PATH : QR_ADDRESS_PATH} fill={color} />
    </Svg>
  );
}

/** Sample QR code from the design, with the DiPay mark in the middle. */
export function QrBox({ kind, size, pad, mark }: { kind: 'pay' | 'address'; size: number; pad: number; mark: number }) {
  return (
    <View style={{ width: size, height: size, padding: pad, borderRadius: 20, boxShadow: '0px 0px 0px 1px #E6ECEB', alignSelf: 'center' }}>
      <View style={{ flex: 1 }}>
        <QrGraphic kind={kind} />
      </View>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ backgroundColor: '#FFFFFF', padding: 6, borderRadius: 12 }}>
          <DipayMark h={mark} />
        </View>
      </View>
    </View>
  );
}
