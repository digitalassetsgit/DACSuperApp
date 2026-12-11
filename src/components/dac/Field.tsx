import { useState } from 'react';
import { Platform, TextInput, View, type KeyboardTypeOptions, type TextInputProps } from 'react-native';
import { dac } from '@/config/theme';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { fontFamily } from '@/lib/fonts';

type Props = {
  label: string;
  icon: IconName;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoComplete?: TextInputProps['autoComplete'];
};

const webNoOutline = Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null;

/** DAC form field: label above a 56px white input with a leading icon. */
export function DacField({ label, icon, value, onChange, placeholder, secure, keyboardType, autoComplete }: Props) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={{ marginTop: 16 }}>
      <T s={12.5} w={600} c={dac.body} style={{ marginBottom: 7, marginLeft: 2 }}>
        {label}
      </T>
      <View
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: dac.mistDeep,
          borderRadius: 14,
          height: 56,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <Icon name={icon} size={19} color={dac.soft} />
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={dac.placeholder}
          secureTextEntry={secure && hidden}
          keyboardType={keyboardType}
          autoComplete={autoComplete}
          autoCapitalize="none"
          style={[
            {
              flex: 1,
              height: '100%',
              fontFamily: fontFamily('manrope', 500),
              fontSize: 15,
              color: dac.deep,
              padding: 0,
            },
            webNoOutline,
          ]}
        />
        {secure ? (
          <Tap accessibilityLabel={hidden ? 'Show password' : 'Hide password'} onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Icon name="eye" size={19} color={dac.soft} />
          </Tap>
        ) : null}
      </View>
    </View>
  );
}
