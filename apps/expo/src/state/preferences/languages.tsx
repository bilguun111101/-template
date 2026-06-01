import { type APP_LANGUAGE_TYPES } from "#/locale/languages";
import * as persisted from "#/state/persisted";
import React from "react";
import { unstable_batchedUpdates } from "react-native";

type SetStateCb = (
  s: persisted.Schema["languagePrefs"],
) => persisted.Schema["languagePrefs"];
type StateContext = persisted.Schema["languagePrefs"];
type ApiContext = {
  setAppLanguage(code: APP_LANGUAGE_TYPES): void;
  setPrimaryLanguage(code: string): void;
  setContentLanguage(code: string): void;
  toggleContentLanguage(code: string): void;
};

const stateContext = React.createContext<StateContext>(
  persisted.defaults.languagePrefs,
);
stateContext.displayName = "LanguagePrefsStateContext";
const apiContext = React.createContext<ApiContext>({
  setAppLanguage(code) {},
  setPrimaryLanguage(code) {},
  toggleContentLanguage(code) {},
  setContentLanguage(code) {},
});
apiContext.displayName = "LanguagePrefsApiContext";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [state, setState] = React.useState(persisted.get("languagePrefs"));

  const setStateWrapped = React.useCallback(
    (fn: SetStateCb) => {
      const s = fn(persisted.get("languagePrefs"));
      unstable_batchedUpdates(() => {
        setState(s);
        persisted.write("languagePrefs", s);
      });
    },
    [setState],
  );

  React.useEffect(
    () =>
      persisted.onUpdate("languagePrefs", (nextLanguagePrefs) => {
        setState(nextLanguagePrefs);
      }),
    [setStateWrapped],
  );

  const api = React.useMemo<React.ContextType<typeof apiContext>>(
    () => ({
      setPrimaryLanguage(code: string) {
        unstable_batchedUpdates(() => {
          setStateWrapped((s) => ({ ...s, primaryLanguage: code }));
        });
      },
      setAppLanguage(code) {
        unstable_batchedUpdates(() => {
          setStateWrapped((s) => ({ ...s, appLanguage: code }));
        });
      },
      toggleContentLanguage(code) {
        unstable_batchedUpdates(() => {
          setStateWrapped((s) => {
            const exists = s.contentLanguages.includes(code);
            const next = exists
              ? s.contentLanguages.filter((lang) => lang !== code)
              : s.contentLanguages.concat(code);
            return {
              ...s,
              contentLanguages: next,
            };
          });
        });
      },
      setContentLanguage(code) {
        unstable_batchedUpdates(() => {
          setStateWrapped((s) => ({ ...s, contentLanguages: [code] }));
        });
      },
    }),
    [],
  );

  return (
    <stateContext.Provider value={state}>
      <apiContext.Provider value={api}>{children}</apiContext.Provider>
    </stateContext.Provider>
  );
}

export function useLanguagePrefs() {
  return React.useContext(stateContext);
}

export function useLanguagePrefsApi() {
  return React.useContext(apiContext);
}

export function getContentLanguages() {
  return persisted.get("languagePrefs").contentLanguages;
}

export function getAppLanguageAsContentLanguage() {
  return persisted.get("languagePrefs").appLanguage.split("-")[0];
}
