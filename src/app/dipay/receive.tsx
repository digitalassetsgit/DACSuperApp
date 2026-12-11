import { useState } from 'react';
import { Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, CurrencySeg, Notice, Section } from '@/components/dipay/parts';
import { QrBox } from '@/components/dipay/Qr';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Btn, Ill, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { depositAddress, networks, type Currency, type Network } from '@/lib/api';

const CURRENCIES: readonly Currency[] = ['USD', 'USDC', 'USDT'];

/** 21 Receive stablecoins: deposit address per network. */
export default function ReceiveDeposit() {
  const [coin, setCoin] = useState<Currency>('USDC');
  const [network, setNetwork] = useState<Network>('Tron');
  const copy = () => Clipboard.setStringAsync(depositAddress.short);

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Receive stablecoins" />
      <View style={{ paddingHorizontal: 60 }}>
        <CurrencySeg items={CURRENCIES} on={coin} onChange={(c) => (c === 'USD' ? router.replace('/dipay/my-code') : setCoin(c))} />
      </View>
      <View style={{ paddingHorizontal: 16 }}>
        <Section title="Network" right={<Ill />} style={{ marginTop: 16 }} />
        <Row style={{ gap: 8, marginTop: 10 }}>
          {networks.map((n) =>
            n.name === network ? (
              <Tag key={n.name} label={n.name} bg={dp.green} color="#FFFFFF" size={13} px={14} py={8} onPress={() => setNetwork(n.name)} />
            ) : (
              <Tag key={n.name} label={n.name} bg="#FFFFFF" color={dp.g600} ring={dp.g200} size={13} px={14} py={8} onPress={() => setNetwork(n.name)} />
            ),
          )}
        </Row>
        <Card style={{ marginTop: 14, padding: 18, alignItems: 'center' }}>
          <T s={16} w={700} c={dp.ink}>
            Your {coin} deposit address
          </T>
          <T s={12.5} c={dp.muted} style={{ marginTop: 2 }}>
            {network} network
          </T>
          <View style={{ marginTop: 14 }}>
            <QrBox kind="address" size={190} pad={12} mark={28} />
          </View>
          <Row style={{ alignSelf: 'stretch', gap: 10, marginTop: 14, paddingVertical: 12.5, paddingHorizontal: 12, borderRadius: 14, backgroundColor: dp.g100 }}>
            <T s={13} w={600} c={dp.ink} style={{ flex: 1 }}>
              {depositAddress.short}
            </T>
            <Tap accessibilityLabel="Copy address" onPress={copy} hitSlop={8}>
              <Icon name="copy" size={19} color={dp.green} />
            </Tap>
          </Row>
        </Card>
        <Notice style={{ marginTop: 12 }} text={`Send only ${coin} on the ${network} network to this address. Other coins or networks can be lost.`} />
      </View>
      <View style={{ flex: 1 }} />
      <Row style={{ gap: 12, paddingHorizontal: 20, paddingBottom: 44, marginTop: 16 }}>
        <Btn label="Copy address" icon="copy" variant="whiteDp" style={{ flex: 1 }} onPress={copy} />
        <Btn
          label="Share"
          icon="share"
          variant="green"
          style={{ flex: 1 }}
          onPress={() => Share.share({ message: `My ${coin} deposit address on ${network}: ${depositAddress.short}` }).catch(() => {})}
        />
      </Row>
    </Screen>
  );
}
