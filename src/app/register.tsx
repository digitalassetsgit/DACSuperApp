import { View } from 'react-native';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bg, dac } from '@/config/theme';
import { DacField } from '@/components/dac/Field';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Btn, IconBtn, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { registerSchema, useAuth, type RegisterValues } from '@/lib/auth';

/** 08 Register. Mock: Create account always opens the app. */
export default function Register() {
  const register = useAuth((s) => s.register);
  const { control, getValues } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: 'Zach Barbaza', email: '', mobile: '', password: '', agree: true },
  });
  const back = () => (router.canGoBack() ? router.back() : router.replace('/login'));

  return (
    <Screen background={bg.dacLight}>
      <Row style={{ height: 52, paddingHorizontal: 20 }}>
        <IconBtn label="Back" icon="back" sw={2} size={40} radius={14} ring={dac.mistDeep} color={dac.deep} onPress={back} />
      </Row>
      <View style={{ paddingHorizontal: 20 }}>
        <T s={28} w={800} ls={-0.6} c={dac.deep} style={{ marginTop: 6 }}>
          Create your account
        </T>
        <T s={15} w={500} lh={1.5} c={dac.body} style={{ marginTop: 8 }}>
          One Digital Assets Capital account covers every DAC platform and website. Already registered? Log in instead.
        </T>
        <Controller control={control} name="fullName" render={({ field }) => <DacField label="Full name" icon="user" value={field.value} onChange={field.onChange} autoComplete="name" />} />
        <Controller
          control={control}
          name="email"
          render={({ field }) => <DacField label="Email" icon="mail" value={field.value} onChange={field.onChange} placeholder="you@email.com" keyboardType="email-address" autoComplete="email" />}
        />
        <Controller
          control={control}
          name="mobile"
          render={({ field }) => <DacField label="Mobile number" icon="phone" value={field.value} onChange={field.onChange} placeholder="+63 9XX XXX XXXX" keyboardType="phone-pad" autoComplete="tel" />}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => <DacField label="Password" icon="lock" value={field.value} onChange={field.onChange} placeholder="At least 8 characters" secure autoComplete="new-password" />}
        />
        <Controller
          control={control}
          name="agree"
          render={({ field }) => (
            <Tap
              accessibilityRole="checkbox"
              accessibilityState={{ checked: field.value }}
              accessibilityLabel="I agree to the Terms and Privacy Policy"
              onPress={() => field.onChange(!field.value)}
              style={{ flexDirection: 'row', gap: 10, marginTop: 18, alignItems: 'flex-start' }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 6,
                  backgroundColor: field.value ? dac.deep : '#FFFFFF',
                  borderWidth: field.value ? 0 : 1.5,
                  borderColor: dac.dim,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {field.value ? <Icon name="check" size={14} sw={2.6} color="#FFFFFF" /> : null}
              </View>
              <T s={13} lh={1.45} c={dac.body}>
                I agree to the <T s={13} w={700} c={dac.deep}>Terms</T> and <T s={13} w={700} c={dac.deep}>Privacy Policy</T>
              </T>
            </Tap>
          )}
        />
        <Btn
          label="Create account"
          style={{ marginTop: 24 }}
          onPress={async () => {
            await register(getValues());
            router.replace('/platforms');
          }}
        />
      </View>
      <View style={{ flex: 1 }} />
      <Row style={{ justifyContent: 'center', marginBottom: 46, marginTop: 16 }}>
        <T s={14} c={dac.body}>
          Have a DAC account already?{' '}
        </T>
        <Tap accessibilityLabel="Log in" onPress={back}>
          <T s={14} w={700} c={dac.deep}>
            Log in
          </T>
        </Tap>
      </Row>
    </Screen>
  );
}
