import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { Card, GroupLabel, PageTitle, SmallIconBtn } from '@/components/dipay/parts';
import { DipayTabBar, useTabBarH } from '@/components/dipay/TabBar';
import { TxRow } from '@/components/dipay/TxRow';
import { Screen } from '@/components/ui/Screen';
import { Ill, Row, Tag } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { transactions, type Currency, type Tx } from '@/lib/api';

const TABS = ['All', 'Income', 'Expenses'] as const;
const CHIPS: ('All currencies' | Currency)[] = ['All currencies', 'USD', 'USDC', 'USDT'];

function Group({ label, list, right }: { label: string; list: Tx[]; right?: ReactNode }) {
  if (!list.length) return null;
  return (
    <>
      <GroupLabel label={label} right={right} style={{ marginTop: label === 'THIS WEEK' ? 18 : 16 }} />
      <Card style={{ marginTop: 10 }}>
        {list.map((tx, i) => (
          <TxRow key={tx.id} tx={tx} first={i === 0} variant="activity" onPress={() => router.push({ pathname: '/dipay/tx/[id]', params: { id: tx.id } })} />
        ))}
      </Card>
    </>
  );
}

/** 23 Activity with income or expense and currency filters. */
export default function Activity() {
  const tabH = useTabBarH();
  const [tab, setTab] = useState<(typeof TABS)[number]>('All');
  const [chip, setChip] = useState<(typeof CHIPS)[number]>('All currencies');
  const shown = transactions.filter(
    (t) => t.week !== 'older' && (tab === 'All' || (tab === 'Income') === t.incoming) && (chip === 'All currencies' || t.currency === chip),
  );
  const thisWeek = shown.filter((t) => t.week === 'this');
  const lastWeek = shown.filter((t) => t.week === 'last');

  return (
    <Screen background={bg.dpLight} font="dmsans" overlay={<DipayTabBar active="activity" />} contentStyle={{ paddingBottom: tabH + 16 }}>
      <PageTitle title="Activity">
        <SmallIconBtn icon="search" label="Search activity" />
        <SmallIconBtn icon="filter" label="Filter activity" iconSize={18} />
      </PageTitle>
      <View style={{ paddingHorizontal: 16 }}>
        <Row style={{ gap: 8, marginTop: 4 }}>
          {TABS.map((t) =>
            t === tab ? (
              <Tag key={t} label={t} bg={dp.green} color="#FFFFFF" size={13.5} px={16} py={8} onPress={() => setTab(t)} />
            ) : (
              <Tag key={t} label={t} bg="#FFFFFF" color={dp.g600} ring={dp.g200} size={13.5} px={16} py={8} onPress={() => setTab(t)} />
            ),
          )}
        </Row>
        <Row style={{ gap: 8, marginTop: 12 }}>
          {CHIPS.map((c) =>
            c === chip ? (
              <Tag key={c} label={c} bg={dp.limeTint} color={dp.green} ring={dp.lime} size={12.5} px={12} py={6} onPress={() => setChip(c)} />
            ) : (
              <Tag key={c} label={c} bg="#FFFFFF" color={dp.g600} ring={dp.g200} size={12.5} px={12} py={6} onPress={() => setChip(c)} />
            ),
          )}
        </Row>
        <Group label="THIS WEEK" list={thisWeek} right={<Ill />} />
        <Group label="LAST WEEK" list={lastWeek} />
        {!thisWeek.length && !lastWeek.length ? (
          <T s={13.5} c={dp.muted} style={{ marginTop: 24, textAlign: 'center' }}>
            No payments match these filters.
          </T>
        ) : null}
      </View>
    </Screen>
  );
}
