import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, CurrencySeg, Radio, RowIcon, Section, Seg, TwoLine } from '@/components/dipay/parts';
import { Screen } from '@/components/ui/Screen';
import { Btn, Ill, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { payMethods, type Currency } from '@/lib/api';
import { fixed, splitAmount } from '@/lib/store';

const CURRENCIES: readonly Currency[] = ['USD', 'USDC', 'USDT'];
const QUICK = [
  { label: '$50', value: '50' },
  { label: '$100', value: '100' },
  { label: '$500', value: '500' },
  { label: '$1,000', value: '1000' },
];

/** 22 Add money and Cash out. */
export default function AddMoney() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const [tab, setTab] = useState<0 | 1>(mode === 'cashout' ? 1 : 0);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [amount, setAmount] = useState('500');
  const [method, setMethod] = useState('bank');
  const { whole, cents } = splitAmount(amount);
  const usd = currency === 'USD';
  const verb = tab === 0 ? 'Add' : 'Cash out';
  const total = usd ? `$${fixed(amount)} USD` : `${fixed(amount)} ${currency}`;

  const choose = (id: string) => {
    setMethod(id);
    if (id === 'crypto') router.push('/dipay/receive');
  };

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title={tab === 0 ? 'Add money' : 'Cash out'} />
      <View style={{ paddingHorizontal: 16 }}>
        <Seg a="Add money" b="Cash out" on={tab} onChange={setTab} />
        <View style={{ marginTop: 12 }}>
          <CurrencySeg items={CURRENCIES} on={currency} onChange={setCurrency} />
        </View>
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <T s={13} c={dp.muted}>
            Amount
          </T>
          <T s={48} w={700} ls={-1.5} c={dp.ink} style={{ marginTop: 4 }}>
            {usd ? '$' : ''}
            {whole}
            <T s={48} w={700} c={dp.mist}>
              {cents}
            </T>
          </T>
          <Row style={{ gap: 8, justifyContent: 'center', marginTop: 14 }}>
            {QUICK.map((q) => (
              <Tag
                key={q.value}
                label={q.label}
                bg="#FFFFFF"
                color={dp.ink}
                ring={dp.g200}
                size={13.5}
                px={16}
                py={8}
                onPress={() => setAmount(q.value)}
              />
            ))}
          </Row>
        </View>
        <Section title={tab === 0 ? 'Pay with' : 'Send to'} right={<Ill />} style={{ marginTop: 20 }} />
        <View style={{ gap: 10, marginTop: 12 }}>
          {payMethods.map((m) => {
            const on = m.id === method;
            return (
              <Tap
                key={m.id}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                accessibilityLabel={m.name}
                onPress={() => choose(m.id)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: '#FFFFFF', boxShadow: on ? '0px 0px 0px 2px #184E45' : '0px 0px 0px 1px #E6ECEB' }}
              >
                <RowIcon icon={m.icon} bg={dp.limeTint} iconSize={19} />
                <TwoLine title={m.name} sub={m.sub} />
                <Radio on={on} />
              </Tap>
            );
          })}
        </View>
      </View>
      <View style={{ flex: 1 }} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 44, marginTop: 16 }}>
        <Btn label={`${verb} ${total}`} variant="green" onPress={() => (router.canGoBack() ? router.back() : router.replace('/dipay'))} />
      </View>
    </Screen>
  );
}
