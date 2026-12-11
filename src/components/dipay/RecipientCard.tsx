import { router } from 'expo-router';
import { dp } from '@/config/theme';
import { Avatar, Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import type { Payee } from '@/lib/api';
import { recipientCard } from '@/lib/send';
import { Card, TwoLine } from './parts';

/** Recipient summary with Change, shown above the amount. */
export function RecipientCard({ payee }: { payee: Payee }) {
  const r = recipientCard(payee);
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, gap: 12 }}>
      <Avatar init={payee.init} bg={payee.bg} c={payee.c} s={42} />
      <TwoLine title={r.title} sub={r.sub} gap={0} />
      <Tap accessibilityLabel="Change recipient" onPress={() => router.navigate('/dipay/send')} hitSlop={8}>
        <T s={13.5} w={600} c={dp.green}>
          Change
        </T>
      </Tap>
    </Card>
  );
}
