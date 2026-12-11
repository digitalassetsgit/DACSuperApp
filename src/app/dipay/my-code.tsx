import { Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, Seg } from '@/components/dipay/parts';
import { QrBox } from '@/components/dipay/Qr';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Btn, Ill, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { myCode, profile } from '@/lib/api';

/** 20 Receive: my DiPay QR code. */
export default function MyCode() {
  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Receive" />
      <View style={{ paddingHorizontal: 60 }}>
        <Seg a="Scan" b="My code" on={1} onChange={(i) => i === 0 && router.replace('/dipay/qr-scan')} />
      </View>
      <View style={{ paddingHorizontal: 24, marginTop: 16, paddingBottom: 24 }}>
        <Card style={{ padding: 18, alignItems: 'center' }}>
          <Row style={{ justifyContent: 'center', gap: 10 }}>
            <Avatar init={profile.initials} s={44} />
            <View>
              <T s={17} w={700} c={dp.ink}>
                {profile.name}
              </T>
              <T s={13} c={dp.muted}>
                {profile.handle}
              </T>
            </View>
          </Row>
          <View style={{ marginTop: 14 }}>
            <QrBox kind="pay" size={200} pad={14} mark={30} />
          </View>
          <T s={13.5} lh={1.5} c={dp.muted} align="center" style={{ marginTop: 16 }}>
            Show this code to get paid by any DiPay user.
          </T>
          <Ill block style={{ marginTop: 8 }} />
        </Card>
        <Row style={{ gap: 10, marginTop: 16 }}>
          <Btn label="Set amount" icon="plus" variant="whiteDp" size={14.5} style={{ flex: 1 }} />
          <Btn label="Copy link" icon="copy" variant="whiteDp" size={14.5} style={{ flex: 1 }} onPress={() => Clipboard.setStringAsync(myCode.link)} />
        </Row>
        <Btn
          label="Share my code"
          icon="share"
          variant="green"
          style={{ marginTop: 12 }}
          onPress={() => Share.share({ message: `Pay me on DiPay: ${myCode.link}` }).catch(() => {})}
        />
        <Tap
          accessibilityLabel="Receive USDC or USDT"
          onPress={() => router.push('/dipay/receive')}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 16, backgroundColor: dp.limeTint }}
        >
          <Icon name="wallet" size={20} color={dp.green} />
          <T s={13.5} w={600} c={dp.green} style={{ flex: 1 }}>
            Receive USDC or USDT
          </T>
          <Icon name="chev" size={18} color={dp.green} />
        </Tap>
      </View>
    </Screen>
  );
}
