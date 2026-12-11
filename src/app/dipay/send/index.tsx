import { useMemo, useState } from 'react';
import { Platform, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, ListRow, RowIcon, Section, TwoLine } from '@/components/dipay/parts';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Ill, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { fontFamily } from '@/lib/fonts';
import { pastPayees, type Payee } from '@/lib/api';
import { useApp } from '@/lib/store';

const filters = [
  { key: 'all', label: 'Recent' },
  { key: 'dipay', label: 'DiPay users' },
  { key: 'wallet', label: 'Wallet address' },
  { key: 'bank', label: 'Bank' },
] as const;

/** 13 Send money: choose a recipient. */
export default function SendRecipient() {
  const startSend = useApp((s) => s.startSend);
  const [filter, setFilter] = useState<(typeof filters)[number]['key']>('all');
  const [query, setQuery] = useState('');

  const list = useMemo(
    () =>
      pastPayees.filter(
        (p) =>
          (filter === 'all' || p.kind === filter) &&
          (!query || `${p.name} ${p.sub}`.toLowerCase().includes(query.trim().toLowerCase())),
      ),
    [filter, query],
  );

  const pick = (p: Payee) => {
    startSend({ payeeId: p.id, currency: p.kind === 'wallet' ? 'USDC' : 'USD' });
    router.push('/dipay/send/amount');
  };

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Send money" />
      <View style={{ paddingHorizontal: 16 }}>
        <Row
          style={{
            backgroundColor: '#FFFFFF',
            borderWidth: 1,
            borderColor: dp.green,
            boxShadow: '0px 0px 0px 3px rgba(24,78,69,0.08)',
            height: 54,
            borderRadius: 16,
            paddingHorizontal: 16,
            gap: 12,
          }}
        >
          <Icon name="search" size={19} color={dp.muted} />
          <TextInput
            accessibilityLabel="Search recipients"
            value={query}
            onChangeText={setQuery}
            placeholder="@username, mobile or wallet address"
            placeholderTextColor={dp.mist}
            autoCapitalize="none"
            style={[
              { flex: 1, height: '100%', fontFamily: fontFamily('dmsans', 400), fontSize: 14.5, color: dp.ink, padding: 0 },
              Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null,
            ]}
          />
          <Tap accessibilityLabel="Scan a QR code" onPress={() => router.push('/dipay/qr-scan')} hitSlop={8}>
            <Icon name="scan" size={19} color={dp.green} />
          </Tap>
        </Row>
        <Row style={{ gap: 8, marginTop: 14 }}>
          {filters.map((f) =>
            f.key === filter ? (
              <Tag key={f.key} label={f.label} bg={dp.green} color="#FFFFFF" size={12.5} px={11} py={8} onPress={() => setFilter(f.key)} />
            ) : (
              <Tag key={f.key} label={f.label} bg="#FFFFFF" color={dp.g600} ring={dp.g200} size={12.5} px={11} py={8} onPress={() => setFilter(f.key)} />
            ),
          )}
        </Row>
        <Card style={{ marginTop: 16 }}>
          <Tap
            accessibilityLabel="Send to a wallet address"
            onPress={() => pick(pastPayees.find((p) => p.kind === 'wallet')!)}
            style={{ flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 }}
          >
            <RowIcon icon="wallet" bg={dp.limeTint} iconSize={19} />
            <TwoLine title="Send to a wallet address" sub="USDC or USDT on Ethereum, Tron or Polygon" subLines={2} />
            <T s={13.5} w={600} c={dp.green}>
              Paste
            </T>
          </Tap>
        </Card>
        <Section title="Past payees" right={<Ill />} style={{ marginTop: 18 }} />
        <Card style={{ marginTop: 10, marginBottom: 24 }}>
          {list.map((p, i) => (
            <ListRow key={p.id} first={i === 0} onPress={() => pick(p)}>
              <Avatar init={p.init} bg={p.bg} c={p.c} s={42} />
              <TwoLine title={p.name} sub={p.sub} />
            </ListRow>
          ))}
          {list.length === 0 ? (
            <View style={{ padding: 16 }}>
              <T s={13.5} c={dp.muted}>
                No payees match.
              </T>
            </View>
          ) : null}
        </Card>
      </View>
    </Screen>
  );
}
