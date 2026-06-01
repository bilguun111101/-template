import React from "react";

export { useLanguagePrefs, useLanguagePrefsApi } from "./languages";

import { Provider as LanguagesProvider } from "./languages";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  return <LanguagesProvider>{children}</LanguagesProvider>;
}
