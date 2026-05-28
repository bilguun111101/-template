import React from "react";
import {
  SharedValue,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type StateContext = {
  footerMode: SharedValue<number>;
  headerMode: SharedValue<number>;
};
type SetContext = (v: boolean) => void;

const stateContext = React.createContext<StateContext>({
  headerMode: {
    addListener() {},
    removeListener() {},
    modify() {},
    set() {},
    get() {
      return 0;
    },
    value: 0,
  },
  footerMode: {
    set() {},
    modify() {},
    get() {
      return 0;
    },
    value: 0,
    addListener() {},
    removeListener() {},
  },
});
stateContext.displayName = "MinimalModeStateContext";
const setContext = React.createContext<SetContext>(() => {});
setContext.displayName = "MinimalModeSetContext";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const footerMode = useSharedValue(0);
  const headerMode = useSharedValue(0);
  const setMode = React.useCallback(
    (v: boolean) => {
      "worklet";
      headerMode.set(() => withSpring(v ? 1 : 0, { overshootClamping: true }));
      footerMode.set(() => withSpring(v ? 1 : 0, { overshootClamping: true }));
    },
    [footerMode, headerMode],
  );
  const value = React.useMemo(
    () => ({
      footerMode,
      headerMode,
    }),
    [footerMode, headerMode],
  );
  return (
    <stateContext.Provider value={value}>
      <setContext.Provider value={setMode}>{children}</setContext.Provider>
    </stateContext.Provider>
  );
}

export function useMinimalShellMode() {
  return React.useContext(stateContext);
}
export function useSetMinimalShellMode() {
  return React.useContext(setContext);
}
