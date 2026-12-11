/**
 * Design tokens copied from the DAC Super App Figma file (page "Mobile App").
 * DAC shell screens use Manrope on the navy palette. DiPay screens use DM Sans
 * on the green and lime palette.
 */
export const dac = {
  obsidian: '#081421',
  graphite: '#0C2137',
  deep: '#0F2942',
  body: '#3A5170',
  soft: '#4F6382',
  silver: '#A7B8CC',
  dim: '#D3DEEA',
  platinum: '#F5F7FA',
  mist: '#EDF3F8',
  mistDeep: '#E2EAF3',
  teal: '#087F8C',
  deepTeal: '#066E79',
  blue: '#1E5FD0',
  navy: '#123B74',
  placeholder: '#93A3B9',
  dotOff: '#C9D5E2',
} as const;

export const dp = {
  ink: '#0F302B',
  green: '#184E45',
  void: '#0B231F',
  g600: '#38675F',
  muted: '#4A6B66',
  mist: '#8CA6A2',
  lime: '#CBE45D',
  limeTint: '#F1F7D9',
  g50: '#F6F8F8',
  g100: '#EDF1F0',
  g200: '#DAE3E1',
  line: '#E6ECEB',
  danger: '#B3261E',
  dangerTint: '#FBECEB',
} as const;

/** CSS backgrounds used by the design. React Native 0.88 renders these natively and on web. */
export const bg = {
  dacDark:
    'radial-gradient(80% 45% at 100% 0%, rgba(37,175,190,0.16), rgba(37,175,190,0) 70%), radial-gradient(70% 40% at 0% 100%, rgba(30,95,208,0.18), rgba(30,95,208,0) 70%), linear-gradient(180deg, #0C2137 0%, #081421 100%)',
  dacLight: 'linear-gradient(180deg, #F5F7FA, #EDF3F8)',
  dpLight: 'linear-gradient(180deg, #F6F8F8, #EDF1F0)',
  dpDark:
    'radial-gradient(70% 40% at 100% 0%, rgba(203,228,93,0.10), rgba(203,228,93,0) 70%), radial-gradient(70% 50% at 0% 60%, rgba(24,78,69,0.45), rgba(24,78,69,0) 70%), linear-gradient(180deg, #0F302B, #0B231F 60%, #081A17)',
  scan:
    'radial-gradient(60% 40% at 30% 30%, #3a4a44, rgba(58,74,68,0) 70%), radial-gradient(50% 40% at 80% 50%, #2c3a35, rgba(44,58,53,0) 70%), linear-gradient(180deg, #1d2723, #0d1412)',
  lime: 'linear-gradient(rgba(255,255,255,0.35), rgba(255,255,255,0) 54%), linear-gradient(135deg, #DDED96, #CBE45D 55%, #A4C358)',
} as const;

/** Shadows from the design. "Ring" shadows are 1px outlines that do not change layout. */
/**
 * The Figma frames are renders of the CSS source, so drop shadows keep their negative spread.
 * Set this to true only to mimic Figma's own SVG import, which drops the spread and makes shadows larger.
 */
export const FIGMA_SHADOWS = false;
export const sh = (css: string) => (FIGMA_SHADOWS ? css.replace(/(-?\d+(?:\.\d+)?px -?\d+(?:\.\d+)?px \d+(?:\.\d+)?px) -\d+(?:\.\d+)?px/g, '$1 0px') : css);

export const shadow = {
  card: sh('0px 0px 0px 1px rgba(24,78,69,0.07), 0px 24px 50px -34px rgba(24,78,69,0.38)'),
  ring: (color: string, w = 1) => `0px 0px 0px ${w}px ${color}`,
} as const;

export type FontKind = 'manrope' | 'dmsans';

