import { Platform, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, CurrencySeg, Keypad, Pill, type KeyDef } from '@/components/dipay/parts';
import { RecipientCard } from '@/components/dipay/RecipientCard';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Btn, Ill, Row } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { fontFamily } from '@/lib/fonts';
import { balanceLabel, findPayee, type Currency } from '@/lib/api';
import { pressKey, splitAmount, useApp } from '@/lib/store';

const CURRENCIES: readonly Currency[] = ['USD', 'USDC', 'USDT'];
const KEYS: KeyDef[] = [...['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'].map((key) => ({ key })), { key: 'back', icon: 'back' }];

/** 14 Send money: currency, amount and note. */
export default function SendAmount() {
  const draft = useApp((s) => s.draft);
  const update = useApp((s) => s.updateDraft);
  const payee = findPayee(draft.payeeId);
  const { whole, cents } = splitAmount(draft.amount);
  const usd = draft.currency === 'USD';

  const next = () => {
    if (!(Number(draft.amount) > 0)) return;
    if (!usd || payee.kind === 'wallet') router.push('/dipay/send/network');
    else router.push('/dipay/send/review');
  };

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Send money" />
      <View style={{ paddingHorizontal: 16 }}>
        <RecipientCard payee={payee} />
      </View>
      <View style={{ paddingHorizontal: 60, marginTop: 16 }}>
        <CurrencySeg items={CURRENCIES} on={draft.currency} onChange={(currency) => update({ currency })} />
      </View>
      <View style={{ alignItems: 'center', marginTop: 18 }}>
        <T s={13} c={dp.muted}>
          You send
        </T>
        <T s={52} w={700} ls={-2} c={dp.ink} style={{ marginTop: 4 }} accessibilityLabel="Amount">
          {usd ? '$' : ''}
          {whole}
          <T s={52} w={700} c={dp.mist}>
            {cents}
          </T>
          {usd ? null : (
            <T s={22} w={700} c={dp.g600}>
              {' '}
              {draft.currency}
            </T>
          )}
        </T>
        <View style={{ marginTop: 10 }}>
          <Pill text={balanceLabel[draft.currency]} />
        </View>
        <Ill block style={{ marginTop: 8 }} />
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
        <Row style={{ height: 46, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: dp.line, borderRadius: 14, paddingHorizontal: 16, gap: 12 }}>
          <Icon name="doc" size={17} color={dp.mist} />
          <TextInput
            accessibilityLabel="Note"
            value={draft.note}
            onChangeText={(note) => update({ note })}
            placeholder="Add a note (optional)"
            placeholderTextColor={dp.mist}
            style={[
              { flex: 1, height: '100%', fontFamily: fontFamily('dmsans', 400), fontSize: 14, color: dp.ink, padding: 0 },
              Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null,
            ]}
          />
        </Row>
      </View>
      <View style={{ flex: 1 }} />
      <Keypad keys={KEYS} rowHeight={58} onKey={(k) => update({ amount: pressKey(draft.amount, k) })} style={{ paddingHorizontal: 30, paddingTop: 6 }} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 44, marginTop: 8 }}>
        <Btn label="Continue" trailing="chev" variant="lime" onPress={next} />
      </View>
    </Screen>
  );
}
