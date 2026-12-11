import { useRef, useState, type ComponentRef } from 'react';
import { Platform, ScrollView, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { bg, dp } from '@/config/theme';
import { DipayMark } from '@/components/ui/Brand';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { IconBtn, Ill, Row, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { fontFamily } from '@/lib/fonts';
import { api, supportChat, type ChatMessage } from '@/lib/api';

function Bubble({ m }: { m: ChatMessage }) {
  return (
    <View style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 262 }}>
      <View
        style={
          m.me
            ? { backgroundColor: dp.green, borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomRightRadius: 4, borderBottomLeftRadius: 18, paddingVertical: 11, paddingHorizontal: 14 }
            : { backgroundColor: '#FFFFFF', borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomRightRadius: 18, borderBottomLeftRadius: 4, paddingVertical: 11, paddingHorizontal: 14, boxShadow: '0px 0px 0px 1px #E6ECEB' }
        }
      >
        <T s={14.5} lh={1.45} c={m.me ? '#FFFFFF' : dp.ink}>
          {m.text}
        </T>
      </View>
      <T s={11} c={dp.mist} align={m.me ? 'right' : 'left'} style={{ marginTop: 4 }}>
        {m.time}
      </T>
    </View>
  );
}

/** 28 DiPay Support chat (sample thread, messages stay on the device). */
export default function SupportChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(supportChat);
  const [text, setText] = useState('');
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const send = async (value: string) => {
    const body = value.trim();
    if (!body) return;
    await api.sendSupportMessage(body);
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setMessages((m) => [...m, { id: `local-${m.length}`, text: body, me: true, time }]);
    setText('');
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };

  const composer = (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 10, paddingHorizontal: 16, paddingBottom: 38, backgroundColor: 'rgba(246,248,248,0.96)', borderTopWidth: 1, borderTopColor: dp.line }}>
      <Row style={{ gap: 8, marginBottom: 10, overflow: 'hidden' }}>
        {['Share receipt', 'Wrong network'].map((t) => (
          <Tag key={t} label={t} bg="#FFFFFF" color={dp.g600} ring={dp.g200} size={12.5} px={12} py={7} onPress={() => send(t)} />
        ))}
      </Row>
      <Row style={{ gap: 10 }}>
        <Row style={{ flex: 1, height: 48, borderRadius: 24, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2EAF3', paddingHorizontal: 16, gap: 12 }}>
          <Icon name="image" size={19} color={dp.mist} />
          <TextInput
            accessibilityLabel="Message"
            value={text}
            onChangeText={setText}
            onSubmitEditing={() => send(text)}
            placeholder="Write a message"
            placeholderTextColor={dp.mist}
            returnKeyType="send"
            style={[
              { flex: 1, height: '100%', fontFamily: fontFamily('dmsans', 400), fontSize: 14.5, color: dp.ink, padding: 0 },
              Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null,
            ]}
          />
        </Row>
        <Tap accessibilityLabel="Send message" onPress={() => send(text)} style={{ width: 48, height: 48, borderRadius: 24, backgroundImage: bg.lime, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="send" size={20} sw={2} color={dp.ink} />
        </Tap>
      </Row>
    </View>
  );

  return (
    <Screen background={bg.dpLight} font="dmsans" scroll={false} overlay={composer}>
      <Row style={{ height: 52, justifyContent: 'space-between', paddingHorizontal: 16 }}>
        <IconBtn label="Back" icon="back" sw={2} iconSize={20} size={40} radius={13} ring="rgba(24,78,69,0.08)" color={dp.ink} onPress={() => (router.canGoBack() ? router.back() : router.replace('/dipay/inbox'))} />
        <Row style={{ gap: 10 }}>
          <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: dp.green, alignItems: 'center', justifyContent: 'center' }}>
            <DipayMark h={17} onDark />
          </View>
          <View>
            <T s={15.5} w={700} c={dp.ink}>
              DiPay Support
            </T>
            <T s={12} c={dp.muted}>
              Replies in this chat
            </T>
          </View>
        </Row>
        <View style={{ width: 40 }} />
      </Row>
      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', marginTop: 6 }}>
          <Ill block />
        </View>
        <View style={{ gap: 14, paddingTop: 16, paddingHorizontal: 16 }}>
          {messages.map((m) => (
            <Bubble key={m.id} m={m} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
