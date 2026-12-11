import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp, shadow, sh } from '@/config/theme';
import { BalanceCards } from '@/components/dipay/BalanceCards';
import { DipayHeader, Section } from '@/components/dipay/parts';
import { DipayTabBar, useTabBarH } from '@/components/dipay/TabBar';
import { TxRow } from '@/components/dipay/TxRow';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { balances, favourites, transactions } from '@/lib/api';
import { useApp } from '@/lib/store';

const actions: { icon: IconName; label: string; go: () => void }[] = [
  { icon: 'send', label: 'Send', go: () => router.push('/dipay/send') },
  { icon: 'request', label: 'Request', go: () => router.push('/dipay/my-code') },
  { icon: 'plus', label: 'Add money', go: () => router.push('/dipay/add-money') },
  { icon: 'bank', label: 'Cash out', go: () => router.push({ pathname: '/dipay/add-money', params: { mode: 'cashout' } }) },
];

/** 11 and 12 DiPay wallet home, light and dark. */
export default function DipayHome() {
  const tabH = useTabBarH();
  const dark = useApp((s) => s.theme === 'dark');
  const hidden = useApp((s) => s.hideBalance);
  const toggleHidden = useApp((s) => s.toggleHideBalance);
  const startSend = useApp((s) => s.startSend);
  const tc = dark ? '#F6F8F8' : dp.ink;
  const recent = transactions.slice(0, 3);

  return (
    <Screen
      background={dark ? bg.dpDark : bg.dpLight}
      dark={dark}
      font="dmsans"
      overlay={<DipayTabBar active="home" dark={dark} />}
      contentStyle={{ paddingBottom: tabH + 16 }}
    >
      <DipayHeader dark={dark} />
      <BalanceCards balances={balances} dark={dark} hidden={hidden} onToggleHidden={toggleHidden} />

      <Row style={{ justifyContent: 'space-between', paddingHorizontal: 18, marginTop: 16 }}>
        {actions.map((a) => (
          <Tap key={a.label} accessibilityLabel={a.label} onPress={a.go} style={{ alignItems: 'center', gap: 8, width: 76 }}>
            <View
              style={{
                width: 58,
                height: 58,
                borderRadius: 19,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: dark ? 'rgba(255,255,255,0.07)' : '#FFFFFF',
                boxShadow: dark
                  ? 'inset 0px 1px 0px rgba(255,255,255,0.1), 0px 0px 0px 1px rgba(255,255,255,0.08)'
                  : sh('0px 0px 0px 1px rgba(24,78,69,0.08), 0px 16px 30px -24px rgba(24,78,69,0.5)'),
              }}
            >
              <Icon name={a.icon} size={22} sw={2} color={dark ? dp.lime : dp.green} />
            </View>
            <T s={12.5} w={600} c={dark ? '#DAE3E1' : dp.ink}>
              {a.label}
            </T>
          </Tap>
        ))}
      </Row>

      <Section title="Send again" color={tc} style={{ paddingHorizontal: 20, marginTop: 16 }} />
      <Row style={{ gap: 12, paddingHorizontal: 20, marginTop: 10 }}>
        <Tap accessibilityLabel="New payment" onPress={() => router.push('/dipay/send')} style={{ alignItems: 'center', gap: 6, width: 58 }}>
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: dark ? 'rgba(255,255,255,0.06)' : '#FFFFFF',
              boxShadow: shadow.ring(dark ? 'rgba(203,228,93,0.4)' : dp.g200, 1.5),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="plus" size={20} sw={2} color={dark ? dp.lime : dp.green} />
          </View>
          <T s={12} c={dark ? '#DAE3E1' : dp.muted}>
            New
          </T>
        </Tap>
        {favourites.map((f) => (
          <Tap
            key={f.init}
            accessibilityLabel={`Send to ${f.name}`}
            onPress={() => {
              startSend({ payeeId: f.payee });
              router.push('/dipay/send/amount');
            }}
            style={{ alignItems: 'center', gap: 6, width: 58 }}
          >
            <Avatar init={f.init} bg={f.bg} c={f.c} s={50} />
            <T s={12} c={dark ? '#DAE3E1' : dp.muted}>
              {f.name}
            </T>
          </Tap>
        ))}
      </Row>

      <Section
        title="Recent activity"
        color={tc}
        style={{ paddingHorizontal: 20, marginTop: 20 }}
        right={
          <Tap accessibilityLabel="See all activity" onPress={() => router.navigate('/dipay/activity')}>
            <T s={13.5} w={600} c={dark ? dp.lime : dp.green}>
              See all
            </T>
          </Tap>
        }
      />
      <View
        style={{
          marginTop: 12,
          marginHorizontal: 16,
          borderRadius: 20,
          backgroundColor: dark ? 'rgba(255,255,255,0.05)' : '#FFFFFF',
          boxShadow: dark ? 'inset 0px 0px 0px 1px rgba(255,255,255,0.07)' : shadow.card,
        }}
      >
        {recent.map((tx, i) => (
          <TxRow key={tx.id} tx={tx} first={i === 0} dark={dark} onPress={() => router.push({ pathname: '/dipay/tx/[id]', params: { id: tx.id } })} />
        ))}
      </View>
    </Screen>
  );
}
