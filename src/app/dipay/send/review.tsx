import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, Kv, Notice } from '@/components/dipay/parts';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Btn, Ill } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { findPayee } from '@/lib/api';
import { amountText, amountWithCode, paymentType } from '@/lib/send';
import { useApp } from '@/lib/store';

/** 16 Review payment. */
export default function SendReview() {
  const draft = useApp((s) => s.draft);
  const payee = findPayee(draft.payeeId);
  const coin = draft.currency !== 'USD';

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Review payment" />
      <View style={{ paddingHorizontal: 16 }}>
        <Card style={{ paddingTop: 22, paddingHorizontal: 18, paddingBottom: 8 }}>
          <View style={{ alignItems: 'center' }}>
            <Avatar init={payee.init} bg={payee.bg} c={payee.c} s={58} />
            <T s={13} c={dp.muted} style={{ marginTop: 12 }}>
              Sending to
            </T>
            <T s={18} w={700} c={dp.ink} style={{ marginTop: 2 }}>
              {payee.name}
            </T>
            <T s={12.5} c={dp.muted}>
              {payee.sub}
            </T>
            <T s={40} w={700} ls={-1} c={dp.ink} style={{ marginTop: 16, marginBottom: 14 }}>
              {amountText(draft.amount, draft.currency)}
            </T>
          </View>
          <Kv k="Fee" v="To be confirmed" />
          <Kv k="From" v={`DiPay wallet, ${draft.currency} balance`} />
          <Kv k="Type" v={paymentType(payee, draft.source, draft.network, draft.currency)} />
          {coin ? <Kv k="Network" v={draft.network} /> : null}
          {draft.note ? <Kv k="Note" v={draft.note} /> : null}
          <Kv k="Amount sent" v={amountWithCode(draft.amount, draft.currency)} bold />
        </Card>
        <View style={{ alignItems: 'center', marginTop: 12 }}>
          <Ill block />
        </View>
        <Notice style={{ marginTop: 16 }} tint={dp.g100} color={dp.g600} text="Check the name and amount before you confirm." />
      </View>
      <View style={{ flex: 1 }} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 44, marginTop: 16 }}>
        <Btn label="Confirm and send" icon="lock" variant="green" onPress={() => router.push('/dipay/send/pin')} />
      </View>
    </Screen>
  );
}
