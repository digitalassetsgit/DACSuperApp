import { View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { bg, dac, sh } from '@/config/theme';
import { platforms, type PlatformKey } from '@/config/platforms';
import { DacTabBar } from '@/components/dac/TabBar';
import { DipayMark } from '@/components/ui/Brand';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { useAppWidth } from '@/components/ui/WebFrame';
import { Avatar, IconBtn, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { profile } from '@/lib/api';
import { useApp } from '@/lib/store';

const COIN = require('@assets/design/obj-coin.webp');

function open(key: PlatformKey) {
  if (key === 'dipay') router.push('/dipay');
  else router.push({ pathname: '/coming-soon/[platform]', params: { platform: key } });
}

function Tile({ p }: { p: (typeof platforms)[number] }) {
  const notify = useApp((s) => s.notify[p.key]);
  const toggleNotify = useApp((s) => s.toggleNotify);
  const card = {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 14,
    boxShadow: p.live ? sh('0px 0px 0px 1.5px #1E5FD0, 0px 24px 40px -30px rgba(30,95,208,0.6)') : '0px 0px 0px 1px #E2EAF3',
  } as const;
  const body = (
    <>
      <View
        style={{
          height: 72,
          borderRadius: 14,
          backgroundImage: 'radial-gradient(70% 70% at 50% 45%, #FFFFFF, #EDF3F8)',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: p.live ? 1 : 0.62,
        }}
      >
        <Image source={p.image} style={{ width: 66, height: 66 }} contentFit="contain" />
      </View>
      <T s={15} w={800} c={dac.deep} style={{ marginTop: 10 }}>
        {p.name}
      </T>
      <T s={12} lh={1.35} c={dac.soft} style={{ marginTop: 2, height: 32 }}>
        {p.desc}
      </T>
    </>
  );
  if (p.live) {
    return (
      <Tap accessibilityLabel={p.name} onPress={() => open(p.key)} style={card}>
        {body}
        <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
          <Tag label="Live" bg="#E7F6F7" color={dac.deepTeal} />
          <Row>
            <T s={13} w={700} c={dac.blue}>
              Open
            </T>
            <Icon name="chev" size={15} sw={2.4} color={dac.blue} />
          </Row>
        </Row>
      </Tap>
    );
  }
  // Coming soon tiles hold two separate buttons (open the page, and the bell), never one inside the other.
  return (
    <View style={card}>
      <Tap accessibilityLabel={p.name} onPress={() => open(p.key)}>
        {body}
      </Tap>
      <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
        <Tag label="Coming soon" bg={dac.mist} color={dac.soft} />
        <Tap
          accessibilityLabel={`Notify me about ${p.name}`}
          accessibilityState={{ selected: !!notify }}
          hitSlop={10}
          onPress={() => toggleNotify(p.key)}
        >
          <Icon name="bell" size={16} sw={notify ? 2.4 : 1.8} color={notify ? dac.blue : dac.body} />
        </Tap>
      </Row>
    </View>
  );
}

/** 09 Platform options: the DAC hub after sign in. */
export default function Platforms() {
  // Figma (390 wide): 230pt of copy beside a 120pt coin. Narrower phones shrink both so they never overlap.
  const appW = useAppWidth();
  const coin = appW < 370 ? 96 : 120;
  const descW = appW >= 390 ? 230 : Math.min(230, appW - 40 - 36 - coin + 26);
  return (
    <Screen background={bg.dacLight} overlay={<DacTabBar active="Platforms" />} contentStyle={{ paddingBottom: 100 }}>
      <Row style={{ height: 56, justifyContent: 'space-between', paddingHorizontal: 20 }}>
        <Row style={{ gap: 10 }}>
          <Avatar init={profile.initials} bg={dac.deep} c="#FFFFFF" s={40} />
          <View>
            <T s={12.5} c={dac.soft}>
              Good morning
            </T>
            <T s={17} w={800} c={dac.deep}>
              {profile.first}
            </T>
          </View>
        </Row>
        <IconBtn label="Notifications" icon="bell" ring={dac.mistDeep} color={dac.deep} />
      </Row>
      <View style={{ paddingHorizontal: 20, marginTop: 8 }}>
        <View
          style={{
            overflow: 'hidden',
            borderRadius: 24,
            paddingVertical: 16,
            paddingHorizontal: 18,
            backgroundImage:
              'radial-gradient(60% 80% at 100% 0%, rgba(70,175,231,0.55), rgba(70,175,231,0) 60%), radial-gradient(60% 90% at 0% 100%, rgba(37,175,190,0.35), rgba(37,175,190,0) 70%), linear-gradient(140deg, #1E5FD0 0%, #123B74 55%, #0B2448 100%)',
            boxShadow: sh('inset 0px 1px 0px rgba(255,255,255,0.25), inset 0px 0px 0px 1px rgba(255,255,255,0.12), 0px 30px 50px -30px rgba(18,59,116,0.8)'),
          }}
        >
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(115deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 40%)' }} />
          <Image source={COIN} style={{ position: 'absolute', right: -14, bottom: -12, width: coin, height: coin, opacity: 0.95 }} contentFit="contain" />
          <Row style={{ gap: 8 }}>
            <DipayMark h={18} onDark />
            <T s={12} w={700} ls={1.4} c="rgba(255,255,255,0.85)">
              NOW AVAILABLE
            </T>
          </Row>
          <T s={21} w={800} ls={-0.3} lh={1.2} c="#FFFFFF" style={{ marginTop: 10 }}>
            DiPay is ready in your app
          </T>
          <T s={13} lh={1.45} c="rgba(255,255,255,0.82)" style={{ marginTop: 6, width: descW }}>
            Send, receive and pay by QR with your DAC account.
          </T>
          <Tap
            accessibilityLabel="Open DiPay"
            onPress={() => open('dipay')}
            style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', height: 38, borderRadius: 12, paddingHorizontal: 14, alignSelf: 'flex-start' }}
          >
            <T s={13.5} w={700} c={dac.navy}>
              Open DiPay
            </T>
            <Icon name="chev" size={16} sw={2.2} color={dac.navy} />
          </Tap>
        </View>
      </View>
      <Row style={{ justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 18 }}>
        <T s={17} w={700} c={dac.deep}>
          Your platforms
        </T>
        <T s={12.5} c={dac.soft}>
          More coming
        </T>
      </Row>
      <View style={{ paddingHorizontal: 20, marginTop: 12, gap: 12 }}>
        <Row style={{ gap: 12, alignItems: 'stretch' }}>
          <Tile p={platforms[0]} />
          <Tile p={platforms[1]} />
        </Row>
        <Row style={{ gap: 12, alignItems: 'stretch' }}>
          <Tile p={platforms[2]} />
          <Tile p={platforms[3]} />
        </Row>
      </View>
    </Screen>
  );
}
