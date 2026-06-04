import "#/logger/sentry/setup";
import "#/env";

import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { uesColorModeTheme } from "#/alf/util/use-color-mode-theme";
import { useLingui } from "@lingui/react/macro";
import { ThemeProvider } from "#/lib/context";
import { Splash } from "#/components/Splash";
import { QueryProvider, timeout } from "#/lib";
import { SafeAreaProvider } from "react-native-safe-area-context";

import * as Sentry from "@sentry/react-native";

import { init as initPersistedState } from "#/state/persisted";
import { Provider as OnboardingProvider } from "#/state/shell/onboarding";
import { Provider as PrefsStateProvider } from "#/state/preferences";
import { Provider as ShellStateProvider } from "#/state/shell";

import { KeyboardProvider as KeyboardControllerProvider } from "react-native-keyboard-controller";
import I18nProvider from "#/locale/i18nProvider";

function InnerApp() {
  const [isReady, setIsReady] = React.useState(false);
  const theme = uesColorModeTheme();
  const { t: l } = useLingui();

  React.useEffect(() => {
    const _timeout = timeout(() => setIsReady(true), 4000);
    return () => {
      clearTimeout(_timeout);
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Splash isReady={isReady}>
        <React.Fragment>
          <QueryProvider>
            <SafeAreaProvider>
              <View style={styles.container}>
                <Text>Web up App.tsx to start working on your app!</Text>
                <StatusBar style="auto" />
              </View>
            </SafeAreaProvider>
          </QueryProvider>
        </React.Fragment>
      </Splash>
    </ThemeProvider>
  );
}

function App() {
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    void Promise.all([initPersistedState()]).then(() => setIsReady(true));
  }, []);

  if (!isReady) return null;

  return (
    <KeyboardControllerProvider>
      <OnboardingProvider>
        <PrefsStateProvider>
          <I18nProvider>
            <ShellStateProvider>
              <InnerApp />
            </ShellStateProvider>
          </I18nProvider>
        </PrefsStateProvider>
      </OnboardingProvider>
    </KeyboardControllerProvider>
  );
}

export default Sentry.wrap(App);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
