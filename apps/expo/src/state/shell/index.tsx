import React from "react";

import { Provider as ColorModeProvider } from "./color-mode";
import { Provider as MinimalModeProvider } from "./minimal-mode";
import { Provider as ShellLayoutProvider } from "./shell-layout";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  return (
    <ShellLayoutProvider>
      <MinimalModeProvider>
        <ColorModeProvider>{children}</ColorModeProvider>
      </MinimalModeProvider>
    </ShellLayoutProvider>
  );
}
