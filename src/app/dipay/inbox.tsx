import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { Card, GroupLabel, ListRow, PageTitle, RowIcon, SmallIconBtn, TwoLine } from '@/components/dipay/parts';
import { DipayTabBar, useTabBarH } from '@/components/dipay/TabBar';
import { DipayMark } from '@/components/ui/Brand';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Btn, Grow, Ill, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { earlierRequests, paymentRequests, receipts, supportThreads } from '@/lib/api';
import { useApp } from '@/lib/store';

const TABS = [
  { key: 'requests', label: 'Requests' },
  { key: 'receipts', label: 'Receipts' },
  { key: 'support', label: 'Support' },
] as const;
type TabKey = (typeof TABS)[number]['key'];

function InboxTabs({ on }: { on: TabKey }) {
  return (
    <Row style={{ marginTop: 6, marginHorizontal: 16, borderBottomWidth: 1, borderBottomColor: dp.line, alignItems: 'stretch' }}>
      {TABS.map((t) => {
        const active = t.key === on;
        return (
          <Tap
            key={t.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => router.setParams({ tab: t.key })}
            style={{ flex: 1, alignItems: 'center', paddingVertical: 10, borderBottomWidth: 2.5, borderBottomColor: active ? dp.green : 'transparent' }}
          >
            <T s={14.5} w={active ? 700 : 600} c={active ? dp.green : dp.mist}>
              {t.label}
            </T>
          </Tap>
        );
      })}
    </Row>
  );
}

function Requests() {
  const declined = useApp((s) => s.declinedRequests);
  const decline = useApp((s) => s.declineRequest);
  const startSend = useApp((s) => s.startSend);
  const list = paymentRequests.filter((r) => !declined.includes(r.id));
  return (
    <>
      <GroupLabel label="PAYMENT REQUESTS" right={<Ill />} style={{ marginTop: 14 }} />
      {list.map((r) => (
        <Card key={r.id} style={{ paddingTop: 14, paddingHorizontal: 14, paddingBottom: 12, marginTop: 10 }}>
          <Row style={{ gap: 12 }}>
            <Avatar init={r.init} bg={r.bg} c={r.c} s={44} />
            <TwoLine title={r.name} sub={r.note} />
            <T s={15} w={700} c={dp.ink} align="right">
              {r.amount}
            </T>
          </Row>
          <Row style={{ gap: 10, marginTop: 12 }}>
            <Btn label="Decline" variant="whiteDp" height={42} radius={13} size={14} style={{ flex: 1 }} onPress={() => decline(r.id)} />
            <Btn
              label="Pay"
              variant="green"
              height={42}
              radius={13}
              size={14}
              style={{ flex: 1 }}
              onPress={() => {
                startSend({ payeeId: r.payee, currency: r.currency, amount: r.value, note: r.note.split(',')[0], source: 'request' });
                router.push(r.currency === 'USD' ? '/dipay/send/review' : '/dipay/send/network');
              }}
            />
          </Row>
        </Card>
      ))}
      <GroupLabel label="EARLIER" style={{ marginTop: 16 }} />
      <Card style={{ marginTop: 10 }}>
        {earlierRequests.map((e, i) => (
          <ListRow key={e.id} first={i === 0}>
            <RowIcon icon="check" bg={dp.g100} sw={2} />
            <TwoLine title={e.name} sub={e.sub} />
            <T s={14.5} w={700} c={dp.ink}>
              {e.amount}
            </T>
          </ListRow>
        ))}
      </Card>
    </>
  );
}

function Receipts() {
  return (
    <>
      <GroupLabel label="RECEIPTS" right={<Ill />} style={{ marginTop: 14 }} />
      <Card style={{ marginTop: 10 }}>
        {receipts.map((r, i) => (
          <ListRow key={r.id} first={i === 0} onPress={() => router.push({ pathname: '/dipay/tx/[id]', params: { id: r.tx } })}>
            <RowIcon icon="doc" bg={dp.limeTint} />
            <TwoLine title={r.name} sub={r.desc} />
            <View style={{ alignItems: 'flex-end' }}>
              <T s={14.5} w={700} c={dp.ink}>
                {r.amount}
              </T>
              <View style={{ marginTop: 3 }}>
                <Icon name="download" size={16} color={dp.green} />
              </View>
            </View>
          </ListRow>
        ))}
      </Card>
    </>
  );
}

function Support() {
  const openChat = () => router.push('/dipay/support-chat');
  return (
    <>
      <Card style={{ marginTop: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: dp.green, alignItems: 'center', justifyContent: 'center' }}>
          <DipayMark h={22} onDark />
        </View>
        <Grow>
          <T s={16} w={700} c={dp.ink}>
            DiPay Support
          </T>
          <T s={13} lh={1.4} c={dp.muted} style={{ marginTop: 2 }}>
            Ask about a payment, a deposit or your account. We reply in this thread.
          </T>
        </Grow>
      </Card>
      <GroupLabel label="RECENT CHATS" right={<Ill />} style={{ marginTop: 18 }} />
      <Card style={{ marginTop: 10 }}>
        {supportThreads.map((t, i) => (
          <ListRow key={t.id} first={i === 0} onPress={openChat}>
            <RowIcon icon="help" bg={t.tint} />
            <TwoLine title={t.title} sub={t.last} />
            <T s={12} c={dp.mist}>
              {t.when}
            </T>
          </ListRow>
        ))}
      </Card>
      <Btn label="Start a new chat" icon="mail" variant="green" style={{ marginTop: 18 }} onPress={openChat} />
    </>
  );
}

/** 25 to 27 Inbox: Requests, Receipts and Support. */
export default function Inbox() {
  const tabH = useTabBarH();
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const on: TabKey = tab === 'receipts' || tab === 'support' ? tab : 'requests';
  return (
    <Screen background={bg.dpLight} font="dmsans" overlay={<DipayTabBar active="inbox" />} contentStyle={{ paddingBottom: tabH + 16 }}>
      <PageTitle title="Inbox">
        <SmallIconBtn icon="search" label="Search inbox" />
      </PageTitle>
      <InboxTabs on={on} />
      <View style={{ paddingHorizontal: 16 }}>{on === 'requests' ? <Requests /> : on === 'receipts' ? <Receipts /> : <Support />}</View>
    </Screen>
  );
}
