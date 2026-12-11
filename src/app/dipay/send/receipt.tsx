import { Share, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dp, sh } from '@/config/theme';
import { Card, Kv, LimeCircle } from '@/components/dipay/parts';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Btn, IconBtn, Ill, Row } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { findPayee, sampleReceipt } from '@/lib/api';
import { amountText } from '@/lib/send';
import { useApp } from '@/lib/store';

/** 18 Payment sent receipt. */
export default function Receipt() {
  const params = useLocalSearchParams<{ date?: string; reference?: string }>();
  const draft = useApp((s) => s.draft);
  const payee = findPayee(draft.payeeId);
  const date = params.date ?? sampleReceipt.date;
  const reference = params.reference ?? sampleReceipt.reference;
  const amount = amountText(draft.amount, draft.currency);
  const done = () => router.dismissTo('/dipay');
  const who = payee.id === 'maria' ? 'her' : 'their';

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 16 }}>
        <View style={{ width: 40 }} />
        <IconBtn label="Close" icon="x" sw={2} size={40} radius={14} ring={dp.line} color={dp.ink} onPress={done} />
      </Row>
      <View style={{ alignItems: 'center', marginTop: 10 }}>
        <LimeCircle size={76} style={{ boxShadow: sh('0px 20px 40px -20px rgba(164,195,88,0.9)') }}>
          <Icon name="check" size={36} sw={2.6} color={dp.ink} />
        </LimeCircle>
        <T s={24} w={700} c={dp.ink} style={{ marginTop: 18 }}>
          Payment sent
        </T>
        <T s={14} c={dp.muted} style={{ marginTop: 6 }}>
          {payee.name} will see it in {who} wallet.
        </T>
      </View>
      <View style={{ paddingHorizontal: 16, marginTop: 22 }}>
        <Card style={{ paddingTop: 18, paddingHorizontal: 18, paddingBottom: 6 }}>
          <T s={40} w={700} ls={-1} c={dp.ink} align="center">
            {amount}
          </T>
          <View style={{ alignItems: 'center', marginTop: 4, marginBottom: 14 }}>
            <Ill block />
          </View>
          <Kv k="To" v={payee.name} />
          <Kv k="From" v={`DiPay wallet, ${draft.currency}`} />
          <Kv k="Fee" v="To be confirmed" />
          <Kv k="Date" v={date} />
          <Kv k="Reference" v={reference} />
        </Card>
      </View>
      <View style={{ flex: 1 }} />
      <Row style={{ gap: 12, paddingHorizontal: 20, paddingBottom: 44, marginTop: 16 }}>
        <Btn
          label="Share receipt"
          icon="share"
          variant="whiteDp"
          style={{ flex: 1 }}
          onPress={() => Share.share({ message: `DiPay receipt ${reference}: ${amount} to ${payee.name}` }).catch(() => {})}
        />
        <Btn label="Done" variant="green" style={{ flex: 1 }} onPress={done} />
      </Row>
    </Screen>
  );
}
