import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, CurrencySeg, Notice, Pill, Radio, RowIcon, Section, TwoLine } from '@/components/dipay/parts';
import { RecipientCard } from '@/components/dipay/RecipientCard';
import { Screen } from '@/components/ui/Screen';
import { Btn, Ill, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { balanceLabel, findPayee, networks, type Currency } from '@/lib/api';
import { splitAmount, useApp } from '@/lib/store';

const CURRENCIES: readonly Currency[] = ['USD', 'USDC', 'USDT'];

/** 15 Send USDC or USDT: choose the network. */
export default function SendNetwork() {
  const draft = useApp((s) => s.draft);
  const update = useApp((s) => s.updateDraft);
  const payee = findPayee(draft.payeeId);
  const coin = draft.currency === 'USD' ? 'USDC' : draft.currency;
  const { whole, cents } = splitAmount(draft.amount);

  const setCurrency = (c: Currency) => {
    update({ currency: c });
    if (c === 'USD') router.back();
  };

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title={`Send ${coin}`} />
      <View style={{ paddingHorizontal: 16 }}>
        <RecipientCard payee={payee} />
      </View>
      <View style={{ paddingHorizontal: 60, marginTop: 14 }}>
        <CurrencySeg items={CURRENCIES} on={coin} onChange={setCurrency} />
      </View>
      <View style={{ alignItems: 'center', marginTop: 16 }}>
        <T s={13} c={dp.muted}>
          You send
        </T>
        <T s={46} w={700} ls={-1.5} c={dp.ink} style={{ marginTop: 4 }}>
          {whole}
          <T s={46} w={700} c={dp.mist}>
            {cents}
          </T>
          {' '}
          <T s={22} w={700} ls={0} c={dp.g600}>
            {coin}
          </T>
        </T>
        <View style={{ marginTop: 8 }}>
          <Pill text={balanceLabel[coin]} />
        </View>
      </View>
      <View style={{ paddingHorizontal: 16 }}>
        <Section title="Network" right={<Ill />} style={{ marginTop: 20 }} />
        <View style={{ gap: 8, marginTop: 10 }}>
          {networks.map((n) => {
            const on = n.name === draft.network;
            return (
              <Tap
                key={n.name}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                accessibilityLabel={n.name}
                onPress={() => update({ network: n.name })}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingVertical: 12,
                  paddingHorizontal: 14,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  boxShadow: on ? '0px 0px 0px 2px #184E45' : '0px 0px 0px 1px #E6ECEB',
                }}
              >
                <RowIcon icon="globe" bg={dp.g100} size={36} />
                <TwoLine title={n.name} sub={n.sub} gap={1} />
                <Radio on={on} />
              </Tap>
            );
          })}
        </View>
        <Notice
          style={{ marginTop: 12 }}
          text={`Send only ${coin} on the network your recipient uses. A wrong network can lose the funds. Network fee: To be confirmed.`}
        />
      </View>
      <View style={{ flex: 1 }} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 44, marginTop: 16 }}>
        <Btn label="Review payment" trailing="chev" variant="lime" onPress={() => router.push('/dipay/send/review')} />
      </View>
    </Screen>
  );
}
