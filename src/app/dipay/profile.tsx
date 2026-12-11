import { View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { Card, ListRow, PageTitle, RowIcon, SetRow, SmallIconBtn, Toggle } from '@/components/dipay/parts';
import { DipayTabBar, useTabBarH } from '@/components/dipay/TabBar';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Avatar, Grow, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { profile } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useApp } from '@/lib/store';

const RED = '#B3261E';

/** 29 Profile and settings. */
export default function Profile() {
  const tabH = useTabBarH();
  const theme = useApp((s) => s.theme);
  const setTheme = useApp((s) => s.setTheme);
  const signOut = useAuth((s) => s.signOut);

  return (
    <Screen background={bg.dpLight} font="dmsans" overlay={<DipayTabBar active="profile" />} contentStyle={{ paddingBottom: tabH + 16 }}>
      <PageTitle title="Profile">
        <SmallIconBtn icon="settings" label="Settings" />
      </PageTitle>
      <View style={{ paddingHorizontal: 16 }}>
        <Card style={{ padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Avatar init={profile.initials} s={58} />
          <Grow>
            <T s={18} w={700} c={dp.ink}>
              {profile.name}
            </T>
            <T s={13} c={dp.muted}>
              {profile.handle}
            </T>
            <Row style={{ gap: 6, marginTop: 6 }}>
              <Tag label="Verified DAC account" icon="shield" bg={dp.limeTint} color={dp.green} />
            </Row>
          </Grow>
          <Tap accessibilityLabel="My DiPay code" onPress={() => router.push('/dipay/my-code')}>
            <Icon name="qr" size={24} color={dp.green} />
          </Tap>
        </Card>
        <Card style={{ marginTop: 14 }}>
          <SetRow first icon="user" title="Personal details" sub="Name, email and mobile" />
          <SetRow icon="shield" title="Security" sub="PIN, Face ID and devices" onPress={() => router.push('/dipay/security')} />
          <SetRow icon="bank" title="Linked accounts" sub="1 bank, 1 card" />
          <SetRow icon="wallet" title="Saved wallet addresses" sub="USDC and USDT" />
        </Card>
        <Card style={{ marginTop: 12 }}>
          <SetRow
            first
            icon="moon"
            title="Dark mode"
            right={<Toggle label="Dark mode" on={theme === 'dark'} onChange={(v) => setTheme(v ? 'dark' : 'light')} />}
          />
          <SetRow icon="help" title="Help and support" onPress={() => router.push({ pathname: '/dipay/inbox', params: { tab: 'support' } })} />
        </Card>
        <Card style={{ marginTop: 12 }}>
          <SetRow first icon="grid" title="Back to DAC platforms" sub="Switch to another platform" onPress={() => router.replace('/platforms')} />
          <ListRow
            onPress={() => {
              signOut();
              router.replace('/login');
            }}
          >
            <RowIcon icon="logout" bg="#FBECEB" color={RED} size={38} />
            <T s={15} w={600} c={RED} style={{ flex: 1 }}>
              Log out
            </T>
          </ListRow>
        </Card>
      </View>
    </Screen>
  );
}
