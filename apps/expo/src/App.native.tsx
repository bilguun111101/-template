import "#/logger/sentry/setup";
import "#/env";

import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import * as ScreenOrientation from "expo-screen-orientation";

import { RootSiblingParent } from "react-native-root-siblings";

import { Text, View } from "react-native";
import { getLocales } from "#/logger/deviceLocales";
import { IS_ANDROID, IS_IOS } from "./env/common";
import { QueryProvider, timeout } from "#/lib";
import { s } from "#/lib/styles";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeProvider } from "#/lib/context";
import I18nProvider from "#/locale/i18nProvider";
import { uesColorModeTheme } from "#/alf/util/use-color-mode-theme";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import * as Sentry from "@sentry/react-native";
import React from "react";
import { Splash } from "#/components/Splash";
import { init as initPersistedState } from "#/state/persisted";
import { KeyboardControllerProvider } from "#/lib/hooks";
import { Provider as PrefsStateProvider } from "#/state/preferences";

import { Provider as ShellStateProvider } from "#/state/shell";
import { GlobalGestureEventsProvider } from "#/state/global-gesture-events";

SplashScreen.preventAutoHideAsync();
if (IS_IOS) SystemUI.setBackgroundColorAsync("black");
if (IS_ANDROID) {
  // iOS is handled by the config plugin -sfn
  ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
}

function InnerApp() {
  getLocales();
  const theme = uesColorModeTheme();
  const [isReady, setIsReady] = React.useState(false);
  React.useEffect(() => {
    const _timeout = timeout(() => {
      setIsReady(true);
      console.log("timeout");
    }, 4000);
    return () => {
      clearTimeout(_timeout);
    };
  }, []);
  return (
    <ThemeProvider theme={theme}>
      <Splash isReady={isReady}>
        <RootSiblingParent>
          <React.Fragment>
            <QueryProvider>
              <GestureHandlerRootView style={s.h100pct}>
                <GlobalGestureEventsProvider>
                  <View style={[s.alignCenter, s.justifyCenter, s.flex1]}>
                    <Text style={s.blue1}>HELLO WORLD</Text>
                  </View>
                </GlobalGestureEventsProvider>
              </GestureHandlerRootView>
            </QueryProvider>
          </React.Fragment>
        </RootSiblingParent>
      </Splash>
    </ThemeProvider>
  );
}

function App() {
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    Promise.all([initPersistedState()]).then(() => setIsReady(true));
  }, []);

  if (!isReady) return null;

  return (
    // <SessionProvider>
    <KeyboardControllerProvider>
      <PrefsStateProvider>
        <I18nProvider>
          <ShellStateProvider>
            <SafeAreaProvider initialMetrics={initialWindowMetrics}>
              <InnerApp />
            </SafeAreaProvider>
          </ShellStateProvider>
        </I18nProvider>
      </PrefsStateProvider>
    </KeyboardControllerProvider>
    // </SessionProvider>
  );
}

export default Sentry.wrap(App);
