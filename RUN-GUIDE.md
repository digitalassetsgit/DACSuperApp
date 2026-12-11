# DAC Super App: run and test guide

This is the DAC Super App mobile app, built from the Figma design "DAC Super App Mobile v1".
It is an Expo app (SDK 58, React Native 0.88, Expo Router, TypeScript).
There is no backend. Everything you see uses sample data bundled in the app, and the login is a mock that always lets you in.

Last verified: 4 Dec 2026, with Node 24.22.1 and npm 11.21.1.

## 1. What you need

| Tool | Needed for | Notes |
| --- | --- | --- |
| Node.js LTS | everything | Expo SDK 58 needs Node 22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node 26 and later. Odd numbered releases such as 23 and 25 are not supported. Get it from https://nodejs.org (choose LTS). |
| npm | everything | Comes with Node. |
| Git | optional | Only if you want version control. The app does not need it to run. |
| A modern browser | web preview | Chrome or Edge. |
| Expo Go app | phone testing, quickest | See the note below about SDK 58. |
| Android Studio with an emulator | Android on the laptop | Install Android Studio, then create a virtual device in Device Manager (Android 7 or newer). |
| Expo account | tunnel mode, EAS builds | Free at https://expo.dev |

Check your versions in PowerShell:

```powershell
node -v
npm -v
```

### Expo Go and SDK 58

Expo Go only supports the newest SDK. Expo Go for SDK 58 has been in the App Store and Google Play since 23 Oct 2026 (Expo Go 58.0.6 is the current Android build). This app was tested natively in Expo Go 58.0.6 on an Android 14 emulator.

1. Install or update Expo Go from the store.
2. Start Metro with a clean cache: `npx expo start -c`.
3. Scan the QR code. If Expo Go says the project uses an incompatible SDK, update Expo Go.

### Seeing old screens on the phone?

Expo Go and Metro both cache the JavaScript bundle. After copying new files into the project, always:

1. Stop the running `npx expo start` (Ctrl+C).
2. Run `npx expo start -c` (the `-c` clears Metro's cache).
3. On the phone, close Expo Go fully (swipe it away from recent apps), open it again, and scan the QR code again. Or shake the phone and tap **Reload**.

A development build is a version of this app built with your own copy of the native shell. It does not depend on which SDK Expo Go supports. It needs an Expo account and an EAS build (`eas build --profile development`), or a local Android Studio build.

### Windows notes

- The iOS simulator needs a Mac, so it is not possible on Windows.
- To test on an iPhone from Windows, use Expo Go on a real iPhone on the same Wi-Fi as the laptop, or use EAS Build later (section 7).
- Android emulator and the browser both work on Windows.

## 2. Install

Open PowerShell in the project folder and run:

```powershell
npm install
```

To check that every package matches the Expo SDK:

```powershell
npx expo install --check
```

It should print "Dependencies are up to date". To run the full Expo health check:

```powershell
npx expo-doctor
```

Expected: "20/20 checks passed".

`npm install` may print "3 moderate severity vulnerabilities". These are in development tooling, not in the app code. Do not run `npm audit fix --force`, because it can break the Expo versions.

## 3. Run

```powershell
npx expo start -c
```

Then, in the same window, press a key:

- `w` opens the web version at http://localhost:8081 in your browser.
- `a` opens the Android emulator (start the emulator first from Android Studio).
- Scan the QR code with Expo Go (Android) or the Camera app (iPhone, which opens Expo Go) to run on a real phone. The phone and laptop must be on the same Wi-Fi.

Shortcuts that also work:

```powershell
npm run web
npm run android
npm start
```

If the phone cannot reach the laptop (office Wi-Fi, guest network, VPN), use tunnel mode:

```powershell
npx expo login
npx expo start --tunnel
```

Tunnel mode needs a free Expo account. On the box, tunnel mode stopped with "You're not logged in to your Expo account", so run `npx expo login` first.

Stop the server with Ctrl+C. Do not leave it running when you are finished.

## 4. Test

Automatic checks, all of which pass on the box and on the laptop:

```powershell
npx tsc --noEmit
npx expo export --platform web --output-dir dist
```

The first checks the types. The second makes a full production web build in the `dist` folder (safe to delete afterwards). The same checks are available as `npm run typecheck` and `npm run export:web`.

To look at the production web build:

```powershell
npm run serve:web
```

Then open http://localhost:3460 (it downloads the small `serve` helper the first time). Press Ctrl+C to stop.

There is no lint script and no unit test script in this project yet.

### Manual click-through checklist

Start the app with `npx expo start` and press `w`. For a phone sized view, open the browser developer tools and choose a 390 by 844 device.

1. Splash appears, then the intro slides. Swipe or press Next through all 5, then Get Started (or press Skip at any time).
2. Login: press Log in. It always proceeds (mock login). Also try Log in with Face ID, and Create one to open Register, then Create account.
3. Platforms: DiPay Payment shows Live. RWA Exchange, Digital Booking and Digital Insurance open a Coming soon page. On those pages, Notify me when it opens changes to a confirmation.
4. Open DiPay. Home shows the balance cards. Swipe sideways through USD, USDC and USDT. Tap the eye to hide the balance.
5. Profile tab: turn on Dark mode, go back to Home, and check the dark home screen. Turn it off again.
6. Send flow: Home, Send, choose Maria Santos, type 300 on the keypad, add a note, Continue, Confirm and send, enter any 6 PIN digits (the app does not check them), and check the Payment sent receipt. Press Done.
7. Wallet send: Send, Send to a wallet address, choose USDC, enter an amount, pick the Tron network, Review payment.
8. QR: Scan tab in the tab bar, the sample merchant sheet shows Pay 84.20 (Pay opens the review screen), then open My code. Request on Home also opens My code.
9. Receive: from My code, Receive USDC or USDT. Switch the coin and network.
10. Add money and Cash out: from Home.
11. Activity: try All, Income, Expenses and the currency chips. Open a payment to see the details, then Download receipt, Pay again and Report a problem.
12. Inbox: Requests (Decline removes a request, Pay opens review), Receipts (opens the payment), Support (Start a new chat opens the chat).
13. Support chat: type a message and send. It appears in the thread. The quick tags send too.
14. Profile: open Security, switch the toggles, press Remove on the iPad device. Press Help and support.
15. Back to DAC platforms returns to the hub. Log out returns to Login.

## 5. Project structure

```
src/app          Screens and routes (Expo Router). One file is one screen.
  index.tsx        Splash
  intro.tsx        Intro slides
  login.tsx, register.tsx, platforms.tsx
  coming-soon/     RWA Exchange, Booking and Insurance pages
  dipay/           DiPay: home, send/, qr-scan, my-code, receive, add-money,
                   activity, tx/[id], inbox, support-chat, profile, security
src/components   Shared pieces
  ui/              Text, icons, buttons, screen frame
  dac/             DAC hub parts
  dipay/           DiPay parts (tab bar, cards, QR)
src/lib          App logic
  auth.ts          Mock login (the one place to change for real login)
  api/data.ts      All sample data (the one place the data lives)
  api/index.ts     The api layer that screens call
  store.ts         App state (theme, send draft, inbox, security)
src/config       Theme colors and shadows, intro, platforms, coming soon text
assets/design    Images and logos taken from the design
RUN-GUIDE.md     This file
```

### Sample data

All records are sample data from the design. They are labelled "Illustrative Example" where the design shows that label. They are not real people, balances or payments.

The data lives in `src/lib/api/data.ts`. Screens never read it directly. They call functions in `src/lib/api/index.ts`.

### Plugging in a real backend and login later

- Backend: replace the functions in `src/lib/api/index.ts` (for example `balances`, `transactions`, `sendPayment`) with real network calls. Keep the same return shapes and the screens will not need changes. Remove the matching sample data from `data.ts` as each call goes live.
- Login: `src/lib/auth.ts` holds `signIn`, `signInWithFaceId`, `register` and `signOut`. They always succeed today. Replace the bodies with real calls and store the session token with `expo-secure-store` (install it with `npx expo install expo-secure-store`).
- Never commit secrets. Put keys in `.env.local` files, which are already ignored by git.

### The FIGMA_SHADOWS switch

In `src/config/theme.ts`, `FIGMA_SHADOWS` is `true`. Figma draws the card shadows larger and softer than the original HTML did, and this setting matches Figma. Set it to `false` for the tighter shadows of the original HTML.

### Fonts and device frame

Manrope is used on DAC screens and DM Sans on DiPay screens, loaded from the `@expo-google-fonts` packages. On the web build the app draws a mock status bar (9:41) and home bar. On a phone it uses the real ones. In a browser window 440px or wider the app sits in a centred 390x844 phone frame, like the Figma frames, scaled down to fit the window height so nothing is clipped on short laptop screens. Narrower windows (or the browser's device toolbar) show it full width. On tablets (600dp or wider) the native app shows the phone layout as a centred 480dp column. On short phones the intro art shrinks so the text, chips, dots and buttons stay visible; other screens scroll.

## 6. Common tasks

```powershell
npx expo install <package>
```

Use this, not `npm install <package>`, to add a package, because it picks the version that matches the Expo SDK.

## 7. Building for the stores later

Use EAS (Expo Application Services). You need:

- An Expo account (https://expo.dev).
- An Apple Developer account (paid, yearly) for the App Store.
- A Google Play Console account (one time fee) for Google Play.

Commands, to run when you are ready (these were not run on the box because they need your accounts):

```powershell
npm install --global eas-cli
eas login
eas build:configure
eas build --platform android
eas build --platform ios
eas submit --platform android
eas submit --platform ios
```

The app id is `com.digitalassetscapital.superapp` for both stores (set in `app.json`). For a development build to use on a phone, run `eas build --profile development --platform android` (or `ios`) after adding `expo-dev-client` with `npx expo install expo-dev-client`. iOS builds run in the EAS cloud, so a Mac is not needed.

Before a store release, replace the sample data and mock login with the real ones and add proper icons and a privacy policy.

## 8. Troubleshooting

| Problem | Fix |
| --- | --- |
| "Port 8081 is being used" | Another Expo or Metro is running. Close it, or run `npx expo start --port 8082`. |
| Strange errors, old screens, or missing images | Clear the cache with `npx expo start -c`. |
| Still broken after that | Delete the `node_modules` folder, then run `npm install` again. |
| PowerShell says "running scripts is disabled" | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, then open a new PowerShell window. Or type `npx.cmd` and `npm.cmd` instead of `npx` and `npm`. |
| Folder name has spaces (for example `DIGITAL ASSETS`) | Put the path in quotes when you use `cd`, like `cd "C:\Users\Lenovo\Downloads\DIGITAL ASSETS\DACSuperApp"`. The app itself works from a path with spaces. If a tool still complains, move the folder to a short path such as `C:\dev\DACSuperApp`. |
| Very long path errors on Windows | Move the project to a short path such as `C:\dev\DACSuperApp`. |
| Windows Firewall asks about Node.js | Allow it on Private networks. Without this the phone cannot connect. Or use `npx expo start --tunnel`. |
| Phone says it cannot connect | Same Wi-Fi? Turn off VPN. Try `npx expo start --tunnel`. |
| Expo Go says the SDK is not supported | Update Expo Go, or use a development build (section 7). |
| Android emulator not found | Start it from Android Studio first. Make sure `adb` works: add `%LOCALAPPDATA%\Android\Sdk\platform-tools` to your PATH and set `ANDROID_HOME` to `%LOCALAPPDATA%\Android\Sdk`. |
| `npx expo start` changes `tsconfig.json` | Expo reformats the file on first start. This is harmless. |
| Node version error | Install a supported Node LTS (section 1), then open a new PowerShell window. |
