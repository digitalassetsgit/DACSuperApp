import { useState } from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { dp, sh } from '@/config/theme';
import { Icon } from '@/components/ui/Icon';
import { Ill, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import type { Balance } from '@/lib/api';

const CARD_W = 318;
const GAP = 12;

function BalanceCard({ b, hidden, onToggleHidden }: { b: Balance; hidden: boolean; onToggleHidden: () => void }) {
  return (
    <View
      style={{
        width: CARD_W,
        overflow: 'hidden',
        borderRadius: 26,
        paddingTop: 18,
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundImage: `radial-gradient(70% 80% at 100% 0%, rgba(203,228,93,0.28), rgba(203,228,93,0) 60%), radial-gradient(60% 80% at 0% 100%, rgba(56,103,95,0.7), rgba(56,103,95,0) 70%), linear-gradient(150deg, ${b.gradient})`,
        boxShadow: sh('inset 0px 1px 0px rgba(255,255,255,0.22), inset 0px 0px 0px 1px rgba(203,228,93,0.14), 0px 30px 60px -34px rgba(15,48,43,0.85)'),
      }}
    >
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(120deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 38%)' }} />
      <View
        style={{
          position: 'absolute',
          right: -40,
          top: -60,
          width: 190,
          height: 190,
          borderRadius: 100,
          backgroundColor: 'rgba(255,255,255,0.05)',
          boxShadow: 'inset 0px 0px 0px 1px rgba(255,255,255,0.08)',
        }}
      />
      <Row style={{ justifyContent: 'space-between' }}>
        <Row style={{ gap: 8 }}>
          <Icon name="wallet" size={17} color="#DAE3E1" />
          <T s={13} w={500} c="#DAE3E1">
            {b.currency} balance
          </T>
        </Row>
        <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 4, boxShadow: 'inset 0px 0px 0px 1px rgba(255,255,255,0.12)' }}>
          <T s={11} w={600} c="#DAE3E1">
            {b.currency}
          </T>
        </View>
      </Row>
      <Row style={{ gap: 12, marginTop: 12, alignItems: 'flex-start' }}>
        <T s={40} w={700} ls={-1.2} lh={1} c="#F6F8F8">
          {hidden ? '••••••' : b.whole}
          {hidden ? null : (
            <T s={23} w={700} lh={1} c="#B9CBC7">
              {b.cents}
            </T>
          )}
        </T>
        <Tap accessibilityLabel={hidden ? 'Show balance' : 'Hide balance'} onPress={onToggleHidden} hitSlop={10} style={{ marginTop: 6 }}>
          <Icon name="eye" size={20} color="#DAE3E1" />
        </Tap>
      </Row>
      <Row style={{ justifyContent: 'space-between', marginTop: 14 }}>
        <T s={12.5} c="#B9CBC7">
          {b.sub}
        </T>
        <Ill color="rgba(203,228,93,0.9)" />
      </Row>
    </View>
  );
}

/** Swipeable USD, USDC and USDT balance cards with page dots. */
export function BalanceCards({ balances, dark, hidden, onToggleHidden }: { balances: Balance[]; dark: boolean; hidden: boolean; onToggleHidden: () => void }) {
  const [index, setIndex] = useState(0);
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / (CARD_W + GAP));
    if (i !== index) setIndex(Math.max(0, Math.min(balances.length - 1, i)));
  };
  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_W + GAP}
        decelerationRate="fast"
        onScroll={onScroll}
        scrollEventThrottle={32}
        style={{ marginTop: 8, marginBottom: -14, flexGrow: 0 }}
        contentContainerStyle={{ paddingLeft: 16, paddingRight: 16, paddingBottom: 26, gap: GAP }}
      >
        {balances.map((b) => (
          <BalanceCard key={b.currency} b={b} hidden={hidden} onToggleHidden={onToggleHidden} />
        ))}
      </ScrollView>
      <Row style={{ gap: 6, justifyContent: 'center' }}>
        {balances.map((b, k) => (
          <View
            key={b.currency}
            style={{
              height: 6,
              borderRadius: 3,
              width: k === index ? 20 : 6,
              backgroundColor: dark ? (k === index ? dp.lime : 'rgba(255,255,255,0.25)') : k === index ? dp.green : '#C5D3D0',
            }}
          />
        ))}
      </Row>
    </>
  );
}
