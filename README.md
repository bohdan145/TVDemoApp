# TVTest

A demo React Native application built specifically for TV platforms (tvOS and Android TV). This project showcases TV-optimized UI components, remote control navigation, video playback, and Firebase Remote Config integration.

## Features

- **TV-Optimized UI**: Built with `react-native-tvos` for native TV platform support
- **Spatial Navigation**: D-pad/remote control navigation using `react-tv-space-navigation`
- **Video Playback**: Integrated `react-native-video` for streaming content
- **Firebase Integration**: Remote Config for dynamic content management
- **State Management**: Zustand for lightweight state management
- **Storage**: MMKV for fast, secure local storage
- **Continue Watching**: Track and resume video progress
- **Responsive Design**: Pixel-perfect scaling for various TV screen sizes

## Tech Stack

| Category               | Technology                                     |
| ---------------------- | ---------------------------------------------- |
| **Framework**          | `react-native-tvos` 0.83.0                     |
| **Navigation**         | React Navigation v7 (Native Stack)             |
| **Spatial Navigation** | `react-tv-space-navigation` 6.0.0-beta1        |
| **Animation**          | React Native Reanimated 4.x                    |
| **State Management**   | Zustand 5.x                                    |
| **Storage**            | MMKV 4.x                                       |
| **Video Player**       | `react-native-video` 6.x                       |
| **Firebase**           | @react-native-firebase/app, remote-config 23.x |
| **Language**           | TypeScript 5.8                                 |

## Prerequisites

Before running this project, ensure you have the following installed:

### Required Software

| Software           | Version   | Purpose                           |
| ------------------ | --------- | --------------------------------- |
| **Node.js**        | >= 20     | JavaScript runtime                |
| **npm**            | Latest    | Package manager                   |
| **Ruby**           | >= 2.6.10 | CocoaPods dependency (iOS/tvOS)   |
| **Bundler**        | Latest    | Ruby gem manager                  |
| **Java JDK**       | 17+       | Android build                     |
| **Android Studio** | Latest    | Android development               |
| **Xcode**          | Latest    | iOS/tvOS development (macOS only) |
| **CocoaPods**      | >= 1.13   | iOS dependency manager            |

### Platform-Specific Requirements

#### Android TV Development

- Android SDK with API level 33+
- Android TV emulator or physical Android TV device
- Enable Developer Mode on your Android TV device

#### tvOS Development (macOS only)

- Xcode 15+
- Apple TV simulator or physical Apple TV
- Apple Developer Account (for physical device deployment)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd TVTest
```

### 2. Install JavaScript Dependencies

```bash
npm install
```

### 3. Install Ruby Dependencies (iOS/tvOS only)

```bash
bundle install
```

### 4. Install iOS/tvOS Pods (macOS only)

```bash
cd ios
bundle exec pod install
cd ..
```

### 5. Configure Firebase

This project uses Firebase Remote Config for dynamic content. To set up Firebase:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Add an Android app and download `google-services.json` to `android/app/`
3. Add an iOS/tvOS app and download `GoogleService-Info.plist` to `ios/TVTest/`

> **Note**: The demo includes Firebase configuration files inside ios / android folders.

## Running the App

### Starting Metro Bundler

In a separate terminal, start the Metro bundler:

```bash
npm start
```

### Running on Android TV

#### Using Emulator

```bash
npm run android
```

#### Using Physical Device

1. Enable Developer Mode on your Android TV
2. Enable USB Debugging
3. Connect via ADB (wirelessly or USB)
4. Run:
   ```bash
   npm run android
   ```

### Running on tvOS

#### Using Simulator

```bash
npm run ios
```

#### Using Physical Apple TV

1. Connect your Apple TV to Mac via USB-C
2. Select your Apple TV as the destination in Xcode
3. Run from Xcode or use:
   ```bash
   npm run ios
   ```

## Project Structure

```
TVTest/
├── App.tsx                          # App entry point, navigation setup
├── package.json                     # Dependencies and scripts
├── metro.config.js                  # Metro bundler configuration
├── babel.config.js                  # Babel configuration
├── tsconfig.json                    # TypeScript configuration
│
├── android/                         # Android TV native code
│   ├── app/
│   │   ├── build.gradle             # App-level Gradle config
│   │   └── src/main/
│   │       ├── AndroidManifest.xml  # TV manifest declarations
│   │       └── java/com/tvtest/
│   │           └── MainActivity.kt  # Main Android activity
│   └── build.gradle                 # Project-level Gradle config
│
├── ios/                             # iOS/tvOS native code
│   ├── TVTest/
│   │   ├── AppDelegate.swift        # App delegate
│   │   ├── Info.plist               # App configuration
│   │   └── PrivacyInfo.xcprivacy    # Privacy manifest
│   ├── Podfile                      # CocoaPods dependencies
│   └── TVTest.xcodeproj/            # Xcode project
│
└── src/                             # Source code
    ├── components/
    │   ├── common/                  # Shared components
    │   │   ├── Focusable.tsx        # Focusable wrapper component
    │   │   └── Stagger.tsx          # Stagger animation component
    │   ├── player/                  # Video player components
    │   │   ├── VideoPlayer.tsx      # Main video player
    │   │   ├── PlayIcon.tsx         # Play button icon
    │   │   ├── PauseIcon.tsx        # Pause button icon
    │   │   └── BackIcon.tsx         # Back button icon
    │   └── tv/                      # TV-specific components
    │       ├── TVActiveBanner.tsx   # Featured content banner
    │       ├── TVButton.tsx         # TV-optimized button
    │       ├── TVCard.tsx           # Content card
    │       ├── TVSectionRow.tsx     # Horizontal scrollable row
    │       ├── ContinueWatchingSection.tsx
    │       └── MainTVGrid.tsx       # Main content grid
    │
    ├── navigation/
    │   ├── index.ts                 # Navigation exports
    │   └── RootNavigation.tsx       # Root stack navigator
    │
    ├── screens/
    │   ├── HomeScreen/
    │   │   ├── HomeScreen.tsx       # Home screen component
    │   │   ├── HomeScreen.styles.ts # Home screen styles
    │   │   └── index.ts             # Exports
    │   └── PlayerScreen/
    │       ├── PlayerScreen.tsx     # Video player screen
    │       └── index.ts             # Exports
    │
    ├── services/
    │   ├── firebase/
    │   │   ├── remoteConfig.ts      # Firebase Remote Config service
    │   │   └── index.ts             # Firebase exports
    │   ├── videoProgress.ts         # Video progress tracking
    │   └── index.ts                 # Service exports
    │
    ├── store/
    │   ├── contentStore.ts          # Content state management
    │   ├── playerStore.ts           # Player state management
    │   ├── userStore.ts             # User state management
    │   ├── middleware.ts            # Store middleware
    │   └── index.ts                 # Store exports
    │
    ├── hooks/
    │   ├── useGetRemoteConfig.ts    # Remote Config hook
    │   └── index.ts                 # Hook exports
    │
    ├── utils/
    │   ├── remote-control/
    │   │   ├── RemoteControlManager.ts       # Remote control manager
    │   │   ├── RemoteControlManager.interface.ts
    │   │   ├── CustomEventEmitter.ts
    │   │   └── supported-keys.ts     # Supported remote keys
    │   ├── scaled-pixels/
    │   │   └── index.ts             # Pixel scaling utilities
    │   └── index.ts                 # Utility exports
    │
    ├── theme/
    │   └── index.ts                 # Theme configuration
    │
    ├── types/
    │   ├── content.ts               # Content type definitions
    │   ├── user.ts                  # User type definitions
    │   ├── react-native-pixel-perfect.d.ts
    │   └── index.ts                 # Type exports
    │
    └── storage/
        └── index.ts                 # Storage exports
```

## TV-Specific Considerations

### Remote Control Navigation

TV apps use D-pad/remote navigation rather than touch. This project uses `react-tv-space-navigation` for spatial navigation:

**Supported Controls:**

- **D-Pad**: Navigate Up/Down/Left/Right
- **Enter/Select**: Activate focused item
- **Long Enter**: Additional action (if configured)
- **Back**: Navigate back

### Focus Management

All interactive elements must be properly focusable:

```typescript
<View focusable>
  {' '}
  // Makes container focusable
  <TVButton onFocus={() => {}} /> // Individual focus handling
</View>
```

### Visual Feedback

Provide clear visual feedback for focused states:

- Scale transformations
- Border/shadow highlights
- Color changes

### Platform Manifests

Both platforms declare `LEANBACK_LAUNCHER` for TV compatibility:

**Android** ([AndroidManifest.xml](android/app/src/main/AndroidManifest.xml)):

- TV banner configuration
- Leanback launcher category
- Touchscreen feature declarations

**tvOS** ([Info.plist](ios/TVTest/Info.plist)):

- TV-specific settings
- React Native TV banner

## Development Scripts

| Command           | Description         |
| ----------------- | ------------------- |
| `npm start`       | Start Metro bundler |
| `npm run android` | Run on Android TV   |
| `npm run ios`     | Run on tvOS         |
| `npm run lint`    | Run ESLint          |
| `npm test`        | Run Jest tests      |

## Troubleshooting

### Android TV Issues

**App not appearing on TV launcher**

- Verify `LEANBACK_LAUNCHER` category in AndroidManifest.xml
- Check that the app is installed on the correct profile

**Metro bundler connection issues**

```bash
# Clear Metro cache
npm start -- --reset-cache

# Or reset everything
rm -rf node_modules
npm install
cd android && ./gradlew clean && cd ..
```

### tvOS Issues

**CocoaPods errors**

```bash
# Reinstall pods
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

**Build errors in Xcode**

- Clean build folder: Cmd+Shift+K
- Reset simulator: iOS Simulator > Reset Content and Settings
- Verify `RCTNewArchEnabled` is set to `true` in Info.plist

### Firebase Issues

**Remote Config not fetching**

- Verify `google-services.json` (Android) and `GoogleService-Info.plist` (iOS) are correctly placed
- Check Firebase console for Remote Config configuration
- Enable Remote Config in your Firebase project

**Build errors after adding Firebase**

```bash
# iOS/tvOS
cd ios
bundle exec pod install
cd ..

# Android
cd android
./gradlew clean
cd ..
```

## New Architecture

This project uses the React Native New Architecture (TurboModules/Fabric):

- Enabled in [Info.plist](ios/TVTest/Info.plist) with `RCTNewArchEnabled: true`
- Reanimated configured with worklets support in [babel.config.js](babel.config.js)

## TypeScript Configuration

The project extends `@react-native/typescript-config` with additional type definitions for third-party libraries.

## License

This project is a demo application for educational purposes.

## Contributing

This is a demo project. Feel free to fork and modify for your own use cases.
