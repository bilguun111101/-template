"no use memo";
import "#/logger/sentry/setup";
import "#/env";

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

import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "../tamagui.config";

function InnerLayout() {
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
              <Stack />
            </SafeAreaProvider>
          </QueryProvider>
        </React.Fragment>
      </Splash>
    </ThemeProvider>
  );
}

function Layout() {
  const [isReady, setIsReady] = React.useState(false);

  const theme = useColorScheme();

  React.useEffect(() => {
    void Promise.all([initPersistedState()]).then(() => setIsReady(true));
  }, []);

  if (!isReady) return null;
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={theme || "light"}>
      <KeyboardControllerProvider>
        <OnboardingProvider>
          <PrefsStateProvider>
            <I18nProvider>
              <ShellStateProvider>
                <InnerLayout />
              </ShellStateProvider>
            </I18nProvider>
          </PrefsStateProvider>
        </OnboardingProvider>
      </KeyboardControllerProvider>
    </TamaguiProvider>
  );
}

export default Sentry.wrap(Layout);
