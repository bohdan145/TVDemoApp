import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigation } from './src/navigation';
import { NavigationContainer } from '@react-navigation/native';
import {
  Directions,
  SpatialNavigation,
  SpatialNavigationDeviceTypeProvider,
} from 'react-tv-space-navigation';
import { SupportedKeys } from './src/utils/remote-control/supported-keys';
import RemoteControlManager from './src/utils/remote-control/RemoteControlManager';

globalThis.RNFB_SILENCE_MODULAR_DEPRECATION_WARNINGS = true;

SpatialNavigation.configureRemoteControl({
  remoteControlSubscriber: callback => {
    const mapping: { [key in SupportedKeys]: Directions | null } = {
      [SupportedKeys.Right]: Directions.RIGHT,
      [SupportedKeys.Left]: Directions.LEFT,
      [SupportedKeys.Up]: Directions.UP,
      [SupportedKeys.Down]: Directions.DOWN,
      [SupportedKeys.Enter]: Directions.ENTER,
      [SupportedKeys.LongEnter]: Directions.LONG_ENTER,
      [SupportedKeys.Back]: null,
    };

    const remoteControlListener = (keyEvent: SupportedKeys) => {
      callback(mapping[keyEvent]);
      return false;
    };

    return RemoteControlManager.addKeydownListener(remoteControlListener);
  },

  remoteControlUnsubscriber: remoteControlListener => {
    RemoteControlManager.removeKeydownListener(remoteControlListener);
  },
});

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SpatialNavigationDeviceTypeProvider>
        <NavigationContainer>
          <RootNavigation />
        </NavigationContainer>
      </SpatialNavigationDeviceTypeProvider>
    </SafeAreaProvider>
  );
}

export default App;
