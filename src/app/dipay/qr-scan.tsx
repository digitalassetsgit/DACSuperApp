import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { Seg } from '@/components/dipay/parts';
import { QrGraphic } from '@/components/dipay/Qr';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Btn, Grow, IconBtn, Ill, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { sampleMerchant } from '@/lib/api';
import { useApp } from '@/lib/store';

const corner = (pos: object, radius: object) => <View style={[{ position: 'absolute', width: 46, height: 46, borderColor: dp.lime }, pos, radius]} />;

/** Figma scan frame size on the 844 tall frame. */
const FRAME = 260;
/** Space the frame needs around it: 34 above, then the 18 gap, the upload link and a little air above the sheet. */
const FRAME_EXTRA = 34 + 18 + 22 + 12;

/** 19 Scan to pay, with the merchant sheet. */
export default function QrScan() {
  const startSend = useApp((s) => s.startSend);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/dipay'));
  // The merchant sheet sits over the bottom of the screen. Measure it and the space above it
  // so the scan frame shrinks on short phones instead of sliding under the sheet.
  const [sheetH, setSheetH] = useState(0);
  const [areaH, setAreaH] = useState(0);
  const size = areaH ? Math.max(150, Math.min(FRAME, areaH - FRAME_EXTRA)) : FRAME;
  const inset = Math.round((size * 48) / FRAME);
  const pay = () => {
    startSend({ payeeId: 'lakeside-merchant', currency: sampleMerchant.currency, amount: sampleMerchant.amount, source: 'qr' });
    router.push('/dipay/send/review');
  };

  const sheet = (
    <View
      onLayout={(e) => setSheetH(e.nativeEvent.layout.height)}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 4,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingTop: 10,
        paddingHorizontal: 20,
        paddingBottom: 44,
      }}
    >
      <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: dp.g200, alignSelf: 'center', marginBottom: 14 }} />
      <Row style={{ gap: 12 }}>
        <Avatar init={sampleMerchant.init} s={48} />
        <Grow>
          <T s={12.5} c={dp.muted}>
            Paying merchant
          </T>
          <T s={17} w={700} c={dp.ink}>
            {sampleMerchant.name}
          </T>
          <Row style={{ gap: 4 }}>
            <Icon name="shield" size={14} color={dp.g600} />
            <T s={12.5} c={dp.g600}>
              Verified DiPay merchant
            </T>
          </Row>
        </Grow>
      </Row>
      <Row style={{ marginTop: 14, height: 60, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2EAF3', paddingHorizontal: 16, gap: 12 }}>
        <T s={13} w={600} c={dp.muted}>
          {sampleMerchant.currency}
        </T>
        <T s={26} w={700} ls={-0.5} c={dp.ink}>
          {sampleMerchant.amount}
        </T>
      </Row>
      <View style={{ alignItems: 'center', marginTop: 10 }}>
        <Ill block />
      </View>
      <Btn label={`Pay $${sampleMerchant.amount}`} trailing="chev" variant="lime" style={{ marginTop: 10 }} onPress={pay} />
    </View>
  );

  return (
    <Screen background={bg.scan} dark font="dmsans" scroll={false} overlay={sheet}>
      <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 16, zIndex: 3 }}>
        <IconBtn label="Close" icon="x" sw={2} size={40} bg="rgba(255,255,255,0.12)" color="#FFFFFF" onPress={close} />
        <T s={17} w={700} c="#FFFFFF">
          Scan to pay
        </T>
        <IconBtn label="Flash" icon="flash" iconSize={19} size={40} bg="rgba(255,255,255,0.12)" color="#FFFFFF" />
      </Row>
      <View style={{ paddingHorizontal: 60, marginTop: 8, zIndex: 3 }}>
        <Seg a="Scan" b="My code" on={0} dark onChange={(i) => i === 1 && router.replace('/dipay/my-code')} />
      </View>
      <View style={{ flex: 1, marginBottom: sheetH }} onLayout={(e) => setAreaH(e.nativeEvent.layout.height)}>
        <View style={{ width: size, height: size, marginTop: 34, alignSelf: 'center' }}>
          <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 28, boxShadow: '0px 0px 0px 2000px rgba(4,14,12,0.55)' }} />
          {corner({ left: 0, top: 0, borderTopWidth: 4, borderLeftWidth: 4 }, { borderTopLeftRadius: 28 })}
          {corner({ right: 0, top: 0, borderTopWidth: 4, borderRightWidth: 4 }, { borderTopRightRadius: 28 })}
          {corner({ left: 0, bottom: 0, borderBottomWidth: 4, borderLeftWidth: 4 }, { borderBottomLeftRadius: 28 })}
          {corner({ right: 0, bottom: 0, borderBottomWidth: 4, borderRightWidth: 4 }, { borderBottomRightRadius: 28 })}
          <Tap
            accessibilityLabel="Scan this code"
            onPress={pay}
            style={{ position: 'absolute', top: inset, left: inset, right: inset, bottom: inset, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, opacity: 0.92 }}
          >
            <QrGraphic kind="pay" />
          </Tap>
        </View>
        <Tap accessibilityLabel="Upload from gallery" style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 18, zIndex: 3 }}>
          <Icon name="image" size={18} color="#DAE3E1" />
          <T s={13.5} c="#DAE3E1">
            Upload from gallery
          </T>
        </Tap>
      </View>
    </Screen>
  );
}
