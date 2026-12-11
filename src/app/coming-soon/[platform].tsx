import { View } from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dac } from '@/config/theme';
import { comingSoon } from '@/config/comingSoon';
import { Screen } from '@/components/ui/Screen';
import { Btn, Grow, IconBtn, Row, Tag } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { useApp } from '@/lib/store';

/** 10 Coming soon page (RWA Exchange, Digital Booking, Digital Insurance). */
export default function ComingSoon() {
  const { platform } = useLocalSearchParams<{ platform: string }>();
  const key = (platform && platform in comingSoon ? platform : 'rwa') as keyof typeof comingSoon;
  const page = comingSoon[key];
  const notify = useApp((s) => !!s.notify[key]);
  const toggleNotify = useApp((s) => s.toggleNotify);

  return (
    <Screen background={bg.dacLight}>
      <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 20 }}>
        <IconBtn
          label="Back"
          icon="back"
          sw={2}
          size={40}
          ring={dac.mistDeep}
          color={dac.deep}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/platforms'))}
        />
        <T s={17} w={700} c={dac.deep}>
          {page.title}
        </T>
        <View style={{ width: 40 }} />
      </Row>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={{ marginTop: 6, borderRadius: 24, overflow: 'hidden', height: 200 }}>
          <Image source={page.hero} style={{ width: '100%', height: '100%' }} contentFit="cover" />
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(180deg, rgba(8,20,33,0) 30%, rgba(8,20,33,0.85))' }} />
          <View style={{ position: 'absolute', left: 18, right: 18, bottom: 16 }}>
            <Tag label="Coming soon" bg="rgba(255,255,255,0.16)" color="#FFFFFF" />
            <T s={21} w={800} ls={-0.3} c="#FFFFFF" style={{ marginTop: 8 }}>
              {page.heroTitle}
            </T>
          </View>
        </View>
        <T s={14} w={500} lh={1.5} c={dac.body} style={{ marginTop: 16 }}>
          {page.intro}
        </T>
        {page.items.length ? (
          <View style={{ gap: 10, marginTop: 14 }}>
            {page.items.map((it) => (
              <Row key={it.name} style={{ gap: 12, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 10, boxShadow: '0px 0px 0px 1px #E2EAF3' }}>
                <Image source={it.image} style={{ width: 62, height: 50, borderRadius: 12, filter: 'saturate(0.75)' }} contentFit="cover" />
                <Grow>
                  <T s={15} w={700} c={dac.deep}>
                    {it.name}
                  </T>
                  <T s={12.5} c={dac.soft} style={{ marginTop: 2 }}>
                    {it.desc}
                  </T>
                </Grow>
                <Tag label="Coming soon" bg={dac.mist} color={dac.soft} style={{ alignSelf: 'center' }} />
              </Row>
            ))}
          </View>
        ) : null}
        <Btn
          label={notify ? 'We will notify you when it opens' : 'Notify me when it opens'}
          icon={notify ? 'check' : 'bell'}
          onPress={() => toggleNotify(key)}
          style={{ marginTop: 16, marginBottom: 24 }}
        />
      </View>
    </Screen>
  );
}
