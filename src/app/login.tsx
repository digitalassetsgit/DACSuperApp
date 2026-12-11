import { View } from 'react-native';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bg, dac } from '@/config/theme';
import { DacField } from '@/components/dac/Field';
import { DacMark } from '@/components/ui/Brand';
import { Screen } from '@/components/ui/Screen';
import { Btn, Row, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { loginSchema, useAuth, type LoginValues } from '@/lib/auth';
import { profile } from '@/lib/api';

/** 07 Login. Mock: Log in and Face ID always open the app. */
export default function Login() {
  const signIn = useAuth((s) => s.signIn);
  const faceId = useAuth((s) => s.signInWithFaceId);
  const { control, getValues } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: profile.email, password: 'sample-pw1' },
  });

  const enter = () => router.replace('/platforms');
  // Mock sign in: no validation gate, tapping Log in always proceeds.
  const onLogin = async () => {
    await signIn(getValues());
    enter();
  };

  return (
    <Screen background={bg.dacLight}>
      <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
        <DacMark w={40} />
        <T s={28} w={800} ls={-0.6} c={dac.deep} style={{ marginTop: 22 }}>
          Welcome back
        </T>
        <T s={15} w={500} lh={1.5} c={dac.body} style={{ marginTop: 8 }}>
          Use your existing Digital Assets Capital account. The same email and password work in the app and on our websites.
        </T>
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 12 }}>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <DacField label="Email" icon="mail" value={field.value} onChange={field.onChange} keyboardType="email-address" autoComplete="email" />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => <DacField label="Password" icon="lock" value={field.value} onChange={field.onChange} secure autoComplete="password" />}
        />
        <Tap accessibilityLabel="Forgot password?" style={{ alignSelf: 'flex-end', marginTop: 12 }}>
          <T s={13.5} w={600} c={dac.teal}>
            Forgot password?
          </T>
        </Tap>
        <Btn label="Log in" onPress={onLogin} style={{ marginTop: 26 }} />
        <Row style={{ gap: 12, marginVertical: 22 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: dac.dim }} />
          <T s={12.5} c={dac.placeholder}>
            or
          </T>
          <View style={{ flex: 1, height: 1, backgroundColor: dac.dim }} />
        </Row>
        <Btn
          label="Log in with Face ID"
          icon="face"
          iconSize={20}
          variant="white"
          onPress={async () => {
            await faceId();
            enter();
          }}
        />
      </View>
      <View style={{ flex: 1 }} />
      <Row style={{ justifyContent: 'center', marginBottom: 46, marginTop: 16 }}>
        <T s={14} c={dac.body}>
          No account yet?{' '}
        </T>
        <Tap accessibilityLabel="Create one" onPress={() => router.push('/register')}>
          <T s={14} w={700} c={dac.deep}>
            Create one
          </T>
        </Tap>
      </Row>
    </Screen>
  );
}
