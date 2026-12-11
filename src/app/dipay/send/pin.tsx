import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Keypad, type KeyDef } from '@/components/dipay/parts';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { api, findPayee } from '@/lib/api';
import { amountText } from '@/lib/send';
import { useApp } from '@/lib/store';

const PIN_LENGTH = 6;
const KEYS: KeyDef[] = [
  ...['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => ({ key })),
  { key: 'face', icon: 'face', iconSize: 28, color: dp.green },
  { key: '0', weight: 400 },
  { key: 'back', icon: 'back' },
];

/** 17 Confirm payment with the DiPay PIN (mock: any 6 digits). */
export default function SendPin() {
  const draft = useApp((s) => s.draft);
  const payee = findPayee(draft.payeeId);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);

  const pay = async () => {
    if (busy) return;
    setBusy(true);
    const res = await api.sendPayment({ payeeId: draft.payeeId, amount: draft.amount, currency: draft.currency, network: draft.network, note: draft.note });
    router.replace({ pathname: '/dipay/send/receipt', params: { date: res.date, reference: res.reference } });
  };

  const onKey = (k: string) => {
    if (k === 'face') return pay();
    if (k === 'back') return setPin((p) => p.slice(0, -1));
    const next = (pin + k).slice(0, PIN_LENGTH);
    setPin(next);
    if (next.length === PIN_LENGTH) setTimeout(pay, 150);
  };

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Confirm payment" />
      <View style={{ alignItems: 'center', paddingHorizontal: 30, marginTop: 20 }}>
        <View style={{ width: 64, height: 64, borderRadius: 22, backgroundColor: dp.limeTint, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="lock" size={28} color={dp.green} />
        </View>
        <T s={22} w={700} c={dp.ink} style={{ marginTop: 18 }}>
          Enter your DiPay PIN
        </T>
        <T s={14} lh={1.5} c={dp.muted} style={{ marginTop: 8 }} align="center">
          To send {amountText(draft.amount, draft.currency)} to {payee.name}
        </T>
      </View>
      <Row style={{ gap: 10, justifyContent: 'center', marginTop: 28, paddingHorizontal: 14 }}>
        {Array.from({ length: PIN_LENGTH }, (_, k) => (
          <View
            key={k}
            accessibilityLabel={k < pin.length ? 'Entered' : 'Empty'}
            style={{
              // 52 wide on the 390 Figma frame, narrower on smaller phones so all six boxes fit
              flexBasis: 52,
              flexShrink: 1,
              maxWidth: 52,
              height: 60,
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              boxShadow: k === pin.length ? '0px 0px 0px 2px #184E45' : '0px 0px 0px 1px #DAE3E1',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {k < pin.length ? <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: dp.ink }} /> : null}
          </View>
        ))}
      </Row>
      <Tap accessibilityLabel="Use Face ID instead" onPress={pay} style={{ alignSelf: 'center', marginTop: 18 }}>
        <T s={13.5} w={600} c={dp.green}>
          Use Face ID instead
        </T>
      </Tap>
      <View style={{ flex: 1 }} />
      <Keypad keys={KEYS} rowHeight={62} onKey={onKey} style={{ paddingHorizontal: 30, paddingBottom: 50 }} />
    </Screen>
  );
}
