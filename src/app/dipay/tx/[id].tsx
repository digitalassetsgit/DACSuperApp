import { Share, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, Kv, ListRow } from '@/components/dipay/parts';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Ill, Tag } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { findTx, payees, transactions } from '@/lib/api';
import { useApp } from '@/lib/store';

const initials = (name: string) =>
  name.startsWith('Wallet') ? 'W' : name.startsWith('Bank') ? 'B' : name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

/** 24 Payment details. */
export default function TxDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tx = findTx(id ?? '') ?? transactions[1];
  const startSend = useApp((s) => s.startSend);
  const [kind, when] = tx.desc.split(', ');
  const [value, code] = tx.amount.replace('+', '').split(' ');
  const detail = tx.detail ?? {
    title: tx.name,
    kind,
    amount: value,
    rows: [
      ['Date', when ?? ''],
      [tx.incoming ? 'Received to' : 'Paid from', `DiPay wallet, ${tx.currency} balance`],
      ['Fee', 'To be confirmed'],
      ['Reference', 'To be confirmed'],
    ] as [string, string][],
  };
  const payee = payees.find((p) => p.name === tx.name);

  const actions: { icon: IconName; label: string; go: () => void }[] = [
    { icon: 'download', label: 'Download receipt', go: () => Share.share({ message: `DiPay receipt: ${detail.title} ${tx.amount}` }).catch(() => {}) },
    {
      icon: 'send',
      label: 'Pay again',
      go: () => {
        startSend({ payeeId: payee?.id ?? 'lakeside-merchant', currency: tx.currency, amount: value.replace(/[$,]/g, '') });
        router.push('/dipay/send/amount');
      },
    },
    { icon: 'help', label: 'Report a problem', go: () => router.push('/dipay/support-chat') },
  ];

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Payment details" />
      <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
        <Card style={{ paddingTop: 22, paddingHorizontal: 18, paddingBottom: 6 }}>
          <View style={{ alignItems: 'center' }}>
            <Avatar init={initials(tx.name)} s={56} />
            <T s={17} w={700} c={dp.ink} style={{ marginTop: 12 }}>
              {detail.title}
            </T>
            <T s={12.5} c={dp.muted}>
              {detail.kind}
            </T>
            <T s={38} w={700} ls={-1} c={dp.ink} style={{ marginTop: 12 }}>
              {(tx.incoming ? '+' : '') + detail.amount}{' '}
              <T s={18} w={700} c={dp.g600}>
                {code}
              </T>
            </T>
            <Tag label="Completed" bg={dp.limeTint} color={dp.green} style={{ alignSelf: 'center', marginTop: 8, marginBottom: 16 }} />
          </View>
          {detail.rows.map(([k, v]) => (
            <Kv key={k} k={k} v={v} />
          ))}
        </Card>
        <View style={{ alignItems: 'center', marginTop: 12 }}>
          <Ill block />
        </View>
        <Card style={{ marginTop: 14 }}>
          {actions.map((a, i) => (
            <ListRow key={a.label} first={i === 0} onPress={a.go} style={{ paddingVertical: 15 }}>
              <Icon name={a.icon} size={19} color={dp.green} />
              <T s={15} w={600} c={dp.ink} style={{ flex: 1 }}>
                {a.label}
              </T>
              <Icon name="chev" size={18} color={dp.ink} />
            </ListRow>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
