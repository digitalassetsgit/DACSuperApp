import { dp } from '@/config/theme';
import { T } from '@/components/ui/T';
import type { Tx } from '@/lib/api';
import { ListRow, RowIcon, TwoLine } from './parts';

/** Transaction row for the wallet home (light and dark) and Activity. */
export function TxRow({ tx, first, dark = false, variant = 'home', onPress }: { tx: Tx; first?: boolean; dark?: boolean; variant?: 'home' | 'activity'; onPress?: () => void }) {
  const tint =
    variant === 'activity'
      ? tx.amount.startsWith('+')
        ? dp.limeTint
        : dp.g100
      : dark
        ? 'rgba(203,228,93,0.14)'
        : tx.icon === 'down' || tx.icon === 'plus'
          ? dp.limeTint
          : dp.g100;
  const amountColor = dark ? (tx.amount.startsWith('+') ? dp.lime : '#F6F8F8') : tx.incoming ? dp.green : dp.ink;
  return (
    <ListRow first={first} onPress={onPress} borderColor={dark ? 'rgba(255,255,255,0.07)' : dp.line}>
      <RowIcon icon={tx.icon} bg={tint} color={dark ? dp.lime : dp.green} sw={2} />
      <TwoLine title={tx.name} sub={tx.desc} titleColor={dark ? '#F6F8F8' : dp.ink} subColor={dark ? dp.mist : dp.muted} />
      <T s={14.5} w={700} c={amountColor} align="right" numberOfLines={1}>
        {tx.amount}
      </T>
    </ListRow>
  );
}

