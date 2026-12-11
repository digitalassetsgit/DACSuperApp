import { useState } from 'react';
import { View } from 'react-native';
import { bg, dp } from '@/config/theme';
import { BackTitle, Card, Section, SetRow, Toggle } from '@/components/dipay/parts';
import { Screen } from '@/components/ui/Screen';
import { Ill, Tag, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { devices, loginHistory } from '@/lib/api';
import { useApp } from '@/lib/store';

/** 30 Security: Face ID, PIN, two step, devices, login history and limits. */
export default function Security() {
  const security = useApp((s) => s.security);
  const setSecurity = useApp((s) => s.setSecurity);
  const [removed, setRemoved] = useState<string[]>([]);

  return (
    <Screen background={bg.dpLight} font="dmsans">
      <BackTitle title="Security" />
      <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
        <Card style={{ marginTop: 2 }}>
          <SetRow first icon="face" title="Face ID for payments" right={<Toggle label="Face ID for payments" on={security.faceId} onChange={(v) => setSecurity({ faceId: v })} />} />
          <SetRow icon="lock" title="Change DiPay PIN" sub="Last changed Nov 12" />
          <SetRow icon="shield" title="Two step verification" sub="Code by SMS" right={<Toggle label="Two step verification" on={security.twoStep} onChange={(v) => setSecurity({ twoStep: v })} />} />
        </Card>
        <Section title="Trusted devices" right={<Ill />} style={{ marginTop: 18 }} />
        <Card style={{ marginTop: 10 }}>
          {devices
            .filter((d) => !removed.includes(d.id))
            .map((d, i) => (
              <SetRow
                key={d.id}
                first={i === 0}
                icon="phone"
                title={d.name}
                sub={d.sub}
                right={
                  d.current ? (
                    <Tag label="This device" bg={dp.limeTint} color={dp.green} style={{ alignSelf: 'center' }} />
                  ) : (
                    <Tap accessibilityLabel={`Remove ${d.name}`} onPress={() => setRemoved((r) => [...r, d.id])}>
                      <T s={13} w={600} c="#B3261E">
                        Remove
                      </T>
                    </Tap>
                  )
                }
              />
            ))}
        </Card>
        <Section
          title="Login history"
          right={
            <T s={13.5} w={600} c={dp.green}>
              See all
            </T>
          }
          style={{ marginTop: 18 }}
        />
        <Card style={{ marginTop: 10 }}>
          {loginHistory.map((l, i) => (
            <SetRow key={l.id} first={i === 0} icon="check" title={l.name} sub={l.sub} right={null} />
          ))}
        </Card>
        <Section title="Limits" style={{ marginTop: 18 }} />
        <Card style={{ marginTop: 10 }}>
          <SetRow first icon="shield" title="Limits set by your account" sub="Details show here once confirmed" right={null} />
        </Card>
      </View>
    </Screen>
  );
}
