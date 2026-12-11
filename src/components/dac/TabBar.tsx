import { View } from 'react-native';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';

const items: { icon: IconName; label: string }[] = [
  { icon: 'grid', label: 'Platforms' },
  { icon: 'list', label: 'Activity' },
  { icon: 'mail', label: 'Inbox' },
  { icon: 'user', label: 'Profile' },
];

/**
 * DAC hub bottom bar. Only Platforms has a screen in the Figma file, so the
 * other tabs are shown but have no destination yet.
 */
export function DacTabBar({ active = 'Platforms' }: { active?: string }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 86,
        paddingTop: 10,
        paddingHorizontal: 18,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderTopWidth: 1,
        borderTopColor: '#E2EAF3',
      }}
    >
      {items.map((it) => {
        const c = it.label === active ? '#0F2942' : '#93A3B9';
        return (
          <Tap
            key={it.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: it.label === active }}
            accessibilityLabel={it.label}
            style={{ width: 60, alignItems: 'center', gap: 4 }}
          >
            <Icon name={it.icon} size={22} color={c} />
            <T s={11} w={600} c={c}>
              {it.label}
            </T>
          </Tap>
        );
      })}
    </View>
  );
}
