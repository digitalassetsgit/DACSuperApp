import { Stack } from 'expo-router';

const tab = { animation: 'none' as const };

export default function DipayLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F6F8F8' } }}>
      <Stack.Screen name="index" options={tab} />
      <Stack.Screen name="activity" options={tab} />
      <Stack.Screen name="inbox" options={tab} />
      <Stack.Screen name="profile" options={tab} />
      <Stack.Screen name="qr-scan" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="my-code" options={{ animation: 'fade' }} />
    </Stack>
  );
}
