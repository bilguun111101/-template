import * as persisted from "#/state/persisted";
import React from "react";

type StateContext = {
  darkTheme: persisted.Schema["darkTheme"];
  colorMode: persisted.Schema["colorMode"];
};

type SetContext = {
  setDarkTheme(v: persisted.Schema["darkTheme"]): void;
  setColorMode(v: persisted.Schema["colorMode"]): void;
};

const stateContext = React.createContext<StateContext>({
  darkTheme: "dark",
  colorMode: "system",
});
stateContext.displayName = "ColorModeStateContext";
const setContext = React.createContext<SetContext | undefined>(undefined);
setContext.displayName = "ColorModeSetContext";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [darkTheme, setDarkTheme] = React.useState(persisted.get("darkTheme"));
  const [colorMode, setColorMode] = React.useState(persisted.get("colorMode"));

  const value = React.useMemo(
    () => ({
      colorMode,
      darkTheme,
    }),
    [colorMode, darkTheme],
  );

  const set = React.useMemo(
    () => ({
      setDarkTheme(_darkTheme: persisted.Schema["darkTheme"]) {
        setDarkTheme(_darkTheme);
        persisted.write("darkTheme", _darkTheme);
      },
      setColorMode(_colorMode: persisted.Schema["colorMode"]) {
        setColorMode(_colorMode);
        persisted.write("colorMode", _colorMode);
      },
    }),
    [],
  );

  React.useEffect(() => {
    const darkListener = persisted.onUpdate("darkTheme", (nextDarkTheme) => {
      setDarkTheme(nextDarkTheme);
    });
    const colorListener = persisted.onUpdate("colorMode", (nextColorMode) => {
      setColorMode(nextColorMode);
    });
    return () => {
      colorListener();
      darkListener();
    };
  }, []);

  return (
    <stateContext.Provider value={value}>
      <setContext.Provider value={set}>{children}</setContext.Provider>
    </stateContext.Provider>
  );
}

export function useThemePrefs() {
  return React.useContext(stateContext);
}

export function useSetThemePrefs() {
  const c = React.useContext(setContext);
  if (!c) throw Error("You must wrap above Provider in InnerApp.");
  return c;
}
