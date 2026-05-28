import React from "react";
import {
  KeyboardProvider,
  useKeyboardController,
} from "react-native-keyboard-controller";
import { useFocusEffect } from "@react-navigation/native";

const KeyboardControllerRefCountContext = React.createContext<{
  decrementRefCount(): void;
  incrementRefCount(): void;
}>({
  decrementRefCount() {},
  incrementRefCount() {},
});
KeyboardControllerRefCountContext.displayName =
  "KeyboardControllerRefCountContext";

export function KeyboardControllerProvider({
  children,
}: React.PropsWithChildren<{}>) {
  return (
    <KeyboardProvider enabled={false}>
      <KeyboardControllerProviderInner>
        {children}
      </KeyboardControllerProviderInner>
    </KeyboardProvider>
  );
}

function KeyboardControllerProviderInner({
  children,
}: React.PropsWithChildren<{}>) {
  const { setEnabled } = useKeyboardController();
  const refCount = React.useRef(0);

  const value = React.useMemo<
    React.ContextType<typeof KeyboardControllerRefCountContext>
  >(
    () => ({
      incrementRefCount() {
        refCount.current++;
        setEnabled(refCount.current > 0);
      },
      decrementRefCount() {
        refCount.current--;
        setEnabled(refCount.current > 0);

        if (__DEV__ && refCount.current < 0)
          console.error("KeyboardController ref count < 0");
      },
    }),
    [setEnabled],
  );

  return (
    <KeyboardControllerRefCountContext.Provider value={value}>
      {children}
    </KeyboardControllerRefCountContext.Provider>
  );
}

export function useEnableKeyboardController(shouldEnable: boolean) {
  const { decrementRefCount, incrementRefCount } = React.useContext(
    KeyboardControllerRefCountContext,
  );

  useFocusEffect(
    React.useCallback(() => {
      if (!shouldEnable) return;
      incrementRefCount();
      return () => {
        decrementRefCount();
      };
    }, [decrementRefCount, incrementRefCount, shouldEnable]),
  );
}
