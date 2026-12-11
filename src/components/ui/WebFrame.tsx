import { createContext, useContext, type ReactNode } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';

/** Figma frame size. */
export const FRAME_W = 390;
export const FRAME_H = 844;
/** Browser windows at least this wide show the app inside a phone sized frame (phones stay full screen). */
const FRAME_FROM = 440;
/** Native screens at least this wide (tablets) show the app as a centred phone-width column. */
const TABLET_FROM = 600;
const TABLET_COL = 480;

const FrameWidth = createContext<number | null>(null);

/** Width the app is laid out in: the phone frame on wide web windows, the window otherwise. */
export function useAppWidth() {
  const framed = useContext(FrameWidth);
  const { width } = useWindowDimensions();
  return framed ?? width;
}

/**
 * On a browser window wider than a phone (npx expo start, then w) the app would stretch to the
 * full window. This lays it out at the Figma frame size (390x844) and scales the whole phone
 * down to fit the window, so short laptop windows never clip it.
 * Phones, the native app and narrow browser windows render full screen.
 */
export function WebFrame({ children }: { children: ReactNode }) {
  const { width, height } = useWindowDimensions();
  if (Platform.OS !== 'web') {
    // Tablets: keep the phone layout as a centred column instead of stretching it edge to edge.
    if (width < TABLET_FROM) return <>{children}</>;
    const w = Math.min(TABLET_COL, width);
    return (
      <View style={{ flex: 1, backgroundColor: '#E4E9EF', alignItems: 'center' }}>
        <View style={{ flex: 1, width: w, overflow: 'hidden', boxShadow: '0px 0px 0px 1px rgba(15,41,66,0.10)' }}>
          <FrameWidth.Provider value={w}>{children}</FrameWidth.Provider>
        </View>
      </View>
    );
  }
  if (width < FRAME_FROM) return <>{children}</>;
  const scale = Math.min(1, (height - 24) / FRAME_H, (width - 24) / FRAME_W);
  return (
    <View style={{ flex: 1, backgroundColor: '#E4E9EF', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: FRAME_W * scale, height: FRAME_H * scale }}>
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: FRAME_W,
            height: FRAME_H,
            transformOrigin: 'top left',
            transform: [{ scale }],
            borderRadius: 40,
            overflow: 'hidden',
            backgroundColor: '#F5F7FA',
            boxShadow: '0px 0px 0px 1px rgba(15,41,66,0.12), 0px 30px 70px rgba(15,41,66,0.18)',
          }}
        >
          <FrameWidth.Provider value={FRAME_W}>{children}</FrameWidth.Provider>
        </View>
      </View>
    </View>
  );
}
