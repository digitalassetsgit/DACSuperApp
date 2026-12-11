import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** Stroke icons from the design (Lucide style shapes, 24 x 24 grid). */
const shapes = {
  back: [['p', { d: 'M15 18l-6-6 6-6' }]],
  chev: [['p', { d: 'M9 18l6-6-6-6' }]],
  bell: [['p', { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' }], ['p', { d: 'M10.3 21a1.94 1.94 0 0 0 3.4 0' }]],
  send: [['p', { d: 'M22 2L11 13' }], ['p', { d: 'M22 2l-7 20-4-9-9-4 20-7z' }]],
  up: [['p', { d: 'M7 17L17 7' }], ['p', { d: 'M7 7h10v10' }]],
  down: [['p', { d: 'M17 7L7 17' }], ['p', { d: 'M17 17H7V7' }]],
  plus: [['p', { d: 'M12 5v14M5 12h14' }]],
  qr: [['r', { x: 3, y: 3, width: 7, height: 7, rx: 1 }], ['r', { x: 14, y: 3, width: 7, height: 7, rx: 1 }], ['r', { x: 3, y: 14, width: 7, height: 7, rx: 1 }], ['p', { d: 'M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3' }]],
  scan: [['p', { d: 'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2' }], ['p', { d: 'M7 12h10' }]],
  swap: [['p', { d: 'M16 3l4 4-4 4' }], ['p', { d: 'M20 7H4' }], ['p', { d: 'M8 21l-4-4 4-4' }], ['p', { d: 'M4 17h16' }]],
  home: [['p', { d: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' }]],
  list: [['p', { d: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01' }]],
  user: [['c', { cx: 12, cy: 8, r: 4 }], ['p', { d: 'M4 21a8 8 0 0 1 16 0' }]],
  grid: [['r', { x: 3, y: 3, width: 7, height: 7, rx: 2 }], ['r', { x: 14, y: 3, width: 7, height: 7, rx: 2 }], ['r', { x: 3, y: 14, width: 7, height: 7, rx: 2 }], ['r', { x: 14, y: 14, width: 7, height: 7, rx: 2 }]],
  wallet: [['p', { d: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5' }], ['p', { d: 'M17 14h.01' }]],
  gold: [['p', { d: 'M4 18l2-7h12l2 7z' }], ['p', { d: 'M8 11l1.5-5h5L16 11' }]],
  chart: [['p', { d: 'M3 3v18h18' }], ['p', { d: 'M7 15l4-4 3 3 6-6' }]],
  building: [['r', { x: 4, y: 2, width: 16, height: 20, rx: 2 }], ['p', { d: 'M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01' }]],
  pie: [['p', { d: 'M21.2 15.9A10 10 0 1 1 8 2.8' }], ['p', { d: 'M22 12A10 10 0 0 0 12 2v10z' }]],
  credit: [['r', { x: 2, y: 5, width: 20, height: 14, rx: 2 }], ['p', { d: 'M2 10h20M6 15h4' }]],
  cal: [['r', { x: 3, y: 4, width: 18, height: 18, rx: 2 }], ['p', { d: 'M16 2v4M8 2v4M3 10h18' }]],
  more: [['c', { cx: 12, cy: 12, r: 1 }], ['c', { cx: 19, cy: 12, r: 1 }], ['c', { cx: 5, cy: 12, r: 1 }]],
  lock: [['r', { x: 4, y: 11, width: 16, height: 10, rx: 2 }], ['p', { d: 'M8 11V7a4 4 0 0 1 8 0v4' }]],
  mail: [['r', { x: 2, y: 4, width: 20, height: 16, rx: 2 }], ['p', { d: 'M22 6l-10 7L2 6' }]],
  eye: [['p', { d: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' }], ['c', { cx: 12, cy: 12, r: 3 }]],
  face: [['p', { d: 'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2' }], ['p', { d: 'M9 9v1M15 9v1M12 9v4h-1M9 16c1.5 1 4.5 1 6 0' }]],
  phone: [['r', { x: 6, y: 2, width: 12, height: 20, rx: 2 }], ['p', { d: 'M11 18h2' }]],
  shield: [['p', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }], ['p', { d: 'M9 12l2 2 4-4' }]],
  globe: [['c', { cx: 12, cy: 12, r: 10 }], ['p', { d: 'M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20' }]],
  help: [['c', { cx: 12, cy: 12, r: 10 }], ['p', { d: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01' }]],
  logout: [['p', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9' }]],
  check: [['p', { d: 'M20 6L9 17l-5-5' }]],
  copy: [['r', { x: 9, y: 9, width: 13, height: 13, rx: 2 }], ['p', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }]],
  share: [['p', { d: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13' }]],
  bank: [['p', { d: 'M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-7 10 7z' }]],
  flash: [['p', { d: 'M13 2L3 14h9l-1 8 10-12h-9z' }]],
  image: [['r', { x: 3, y: 3, width: 18, height: 18, rx: 2 }], ['c', { cx: 9, cy: 9, r: 2 }], ['p', { d: 'M21 15l-5-5L5 21' }]],
  search: [['c', { cx: 11, cy: 11, r: 8 }], ['p', { d: 'M21 21l-4.3-4.3' }]],
  filter: [['p', { d: 'M22 3H2l8 9.5V19l4 2v-8.5z' }]],
  x: [['p', { d: 'M18 6L6 18M6 6l12 12' }]],
  download: [['p', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3' }]],
  request: [['p', { d: 'M12 5v14' }], ['p', { d: 'M19 12l-7 7-7-7' }]],
  card: [['r', { x: 2, y: 5, width: 20, height: 14, rx: 3 }], ['p', { d: 'M2 10h20' }]],
  settings: [['c', { cx: 12, cy: 12, r: 3 }], ['p', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' }]],
  moon: [['p', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' }]],
  doc: [['p', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }], ['p', { d: 'M14 2v6h6M8 13h8M8 17h5' }]],
  cart: [['c', { cx: 9, cy: 21, r: 1 }], ['c', { cx: 20, cy: 21, r: 1 }], ['p', { d: 'M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6' }]],
  bolt2: [['p', { d: 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4' }]],
} as const;

type Shape = readonly ['p' | 'c' | 'r', Readonly<Record<string, string | number>>];

export type IconName = keyof typeof shapes;

type Props = {
  name: IconName;
  size?: number;
  /** stroke width in the 24 unit grid, as in the design */
  sw?: number;
  color?: string;
};

export function Icon({ name, size = 20, sw = 1.8, color = 'currentColor' }: Props) {
  const common = {
    fill: 'none',
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {(shapes[name] as ReadonlyArray<Shape>).map(([kind, props], i) => {
        if (kind === 'p') return <Path key={i} {...common} {...(props as { d: string })} />;
        if (kind === 'c') return <Circle key={i} {...common} {...(props as { cx: number; cy: number; r: number })} />;
        return <Rect key={i} {...common} {...(props as { x: number; y: number; width: number; height: number })} />;
      })}
    </Svg>
  );
}
