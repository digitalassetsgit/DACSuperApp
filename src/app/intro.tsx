import { useRef, useState } from 'react';
import { FlatList, Platform, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { bg, dac, sh } from '@/config/theme';
import { introSlides, type IntroSlide } from '@/config/intro';
import { DacMark } from '@/components/ui/Brand';
import { Screen } from '@/components/ui/Screen';
import { useAppWidth } from '@/components/ui/WebFrame';
import { Btn, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';

/**
 * The art keeps its Figma height (380) when the screen has room. On shorter phones, or when the
 * chips wrap to a second line, it shrinks so the text and chips never slide under the buttons.
 */
function Slide({ slide, width, height }: { slide: IntroSlide; width: number; height: number }) {
  return (
    <View style={{ width, height, paddingBottom: 14 }}>
      <View
        style={{
          height: 380,
          flexShrink: 1,
          minHeight: 110,
          marginTop: 6,
          marginHorizontal: 20,
          borderRadius: 32,
          overflow: 'hidden',
          backgroundImage: 'radial-gradient(70% 60% at 50% 40%, #FFFFFF 0%, #EDF3F8 60%, #E2EAF3 100%)',
          boxShadow: sh('inset 0px 0px 0px 1px rgba(255,255,255,0.9), 0px 30px 60px -40px rgba(15,41,66,0.45)'),
        }}
      >
        <Image source={slide.image} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: slide.fade ? 0.95 : 1 }} contentFit="cover" />
        {slide.fade ? (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: 'linear-gradient(180deg, rgba(237,243,248,0) 50%, rgba(237,243,248,0.9))',
            }}
          />
        ) : null}
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 30, alignItems: 'center' }}>
        <T s={11.5} w={700} ls={1.8} c={dac.teal} align="center">
          {slide.eyebrow}
        </T>
        <T s={28} w={800} ls={-0.6} lh={1.15} c={dac.deep} align="center" style={{ marginTop: 10 }}>
          {slide.title}
        </T>
        <T s={15} w={500} lh={1.5} c={dac.body} align="center" style={{ marginTop: 10 }}>
          {slide.desc}
        </T>
        {slide.chips ? (
          <Row style={{ gap: 6, flexWrap: 'wrap', justifyContent: 'center', marginTop: 16 }}>
            {slide.chips.map((c) => (
              <Tag key={c} label={c} bg="#FFFFFF" color={dac.body} ring={dac.mistDeep} size={12} px={11} py={6} />
            ))}
          </Row>
        ) : null}
      </View>
    </View>
  );
}

/** 02 to 06 Intro slides with Skip, Next and Get Started. */
export default function Intro() {
  const { slide } = useLocalSearchParams<{ slide?: string }>();
  const start = Math.min(Math.max(Number(slide ?? 0) || 0, 0), introSlides.length - 1);
  const width = useAppWidth();
  const list = useRef<FlatList<IntroSlide>>(null);
  const [index, setIndex] = useState(start);
  const [listH, setListH] = useState(0);
  const insets = useSafeAreaInsets();
  // Figma's 44 includes the 34pt home indicator drawn on web; on a phone use the real inset.
  const bottomGap = Platform.OS === 'web' ? 44 : 10 + Math.max(insets.bottom, 34);
  const last = index === introSlides.length - 1;

  const goTo = (i: number) => {
    setIndex(i);
    list.current?.scrollToIndex({ index: i, animated: true });
  };
  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };
  const toLogin = () => router.replace('/login');

  return (
    <Screen background={bg.dacLight} scroll={false}>
      <Row style={{ height: 52, paddingHorizontal: 20, gap: 8 }}>
        <DacMark w={26} />
        <T s={14} w={700} c={dac.deep}>
          DAC
        </T>
      </Row>
      <View style={{ flex: 1 }} onLayout={(e) => setListH(Math.floor(e.nativeEvent.layout.height))}>
        {listH > 0 ? (
          <FlatList
            ref={list}
            data={introSlides}
            keyExtractor={(s) => s.key}
            horizontal
            pagingEnabled
            bounces={false}
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={start}
            getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
            onMomentumScrollEnd={onScrollEnd}
            onScrollEndDrag={onScrollEnd}
            renderItem={({ item }) => <Slide slide={item} width={width} height={listH} />}
            style={{ flexGrow: 0, height: listH }}
          />
        ) : null}
      </View>
      <Row style={{ gap: 6, justifyContent: 'center', marginBottom: 22 }}>
        {introSlides.map((s, k) => (
          <Tap
            key={s.key}
            accessibilityLabel={`Slide ${k + 1}`}
            onPress={() => goTo(k)}
            style={{ height: 6, borderRadius: 3, width: k === index ? 22 : 6, backgroundColor: k === index ? dac.deep : dac.dotOff }}
          />
        ))}
      </Row>
      <View style={{ paddingHorizontal: 20, marginBottom: bottomGap }}>
        {last ? (
          <Btn label="Get Started" onPress={toLogin} />
        ) : (
          <Row style={{ justifyContent: 'space-between' }}>
            <Tap accessibilityLabel="Skip" onPress={toLogin} hitSlop={12}>
              <T s={15} w={600} c={dac.soft}>
                Skip
              </T>
            </Tap>
            <Btn label="Next" trailing="chev" onPress={() => goTo(index + 1)} style={{ width: 140 }} />
          </Row>
        )}
      </View>
    </Screen>
  );
}
