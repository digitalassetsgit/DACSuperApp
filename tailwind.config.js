/** Design tokens from the DAC Super App Figma file (design-tokens.json). */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  // NativeWind on web throws in dev when darkMode is 'media'. The app sets its own theme, so use 'class'.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dac: {
          obsidian: '#081421', graphite: '#0C2137', slate: '#102A43', deep: '#0F2942',
          body: '#3A5170', soft: '#4F6382', silver: '#A7B8CC', dim: '#D3DEEA', platinum: '#F5F7FA',
          mist: '#EDF3F8', mistDeep: '#E2EAF3', teal: '#087F8C', deepTeal: '#066E79', blue: '#1E5FD0',
          navy: '#123B74', placeholder: '#93A3B9',
        },
        dp: {
          ink: '#0F302B', green: '#184E45', void: '#0B231F', g600: '#38675F', muted: '#4A6B66',
          mist: '#8CA6A2', lime: '#CBE45D', limeTint: '#F1F7D9', g50: '#F6F8F8', g100: '#EDF1F0',
          g200: '#DAE3E1', line: '#E6ECEB',
        },
        danger: { DEFAULT: '#B3261E', tint: '#FBECEB' },
      },
      fontFamily: {
        manrope: ['Manrope_500Medium'],
        dmsans: ['DMSans_400Regular'],
      },
    },
  },
  plugins: [],
};
