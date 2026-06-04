import React from "react";

import { Provider as ColorModeProvider } from "./color-mode";
import { Provider as MinimalModeProvider } from "./minimal-mode";
import { Provider as OnboardingProvider } from "./onboarding";
import { Provider as ShellLayoutProvider } from "./shell-layout";

export { useSetMinimalShellMode, useMinimalShellMode } from "./minimal-mode";
export { useThemePrefs, useSetThemePrefs } from "./color-mode";
export { useOnboardingState, useOnboardingDispatch } from "./onboarding";
export { useShellLayout } from "./shell-layout";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  return (
    <ShellLayoutProvider>
      <MinimalModeProvider>
        <ColorModeProvider>
          <OnboardingProvider>{children}</OnboardingProvider>
        </ColorModeProvider>
      </MinimalModeProvider>
    </ShellLayoutProvider>
  );
}
