import { web } from "#/alf/util/platform";
import {
  CENTER_COLUMN_OFFSET,
  SCROLLBAR_OFFSET,
} from "#/components/Layout/const";
import React from "react";
import { ScrollViewProps, View, ViewProps, YStack } from "tamagui";
import { ScrollbarOffsetContext } from "./context";
import { StyleProp, StyleSheet } from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from "react-native-keyboard-controller";
import { IS_WEB } from "#/env/common";
import Animated, {
  AnimatedScrollViewProps,
  useAnimatedProps,
} from "react-native-reanimated";
import { AnimatedScroll, ScreenOuter, TAnimatedScrollProps } from "../Tamagui";
import { useTheme } from "#/lib/context";
import { useShellLayout } from "#/state/shell";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export * from "#/components/Layout/const";

/**
 *
 */
export const Screen = React.memo(
  ({
    noInsetTop,
    minimalShell,
    ...props
  }: ViewProps & { noInsetTop?: boolean; minimalShell?: boolean }) => {
    const insets = useSafeAreaInsets();
    return (
      <ScreenOuter
        // overridable
        paddingTop={noInsetTop ? 0 : insets.top}
        {...props}
      />
    );
  },
);

/**
 *
 */
export const Content = React.memo(
  React.forwardRef<
    Animated.ScrollView,
    AnimatedScrollViewProps & ViewProps & { ignoreTabletLayoutOffset?: boolean }
  >(({ children, ignoreTabletLayoutOffset, ...props }, ref) => {
    const t = useTheme();
    const { footerHeight } = useShellLayout();
    const animatedProps: TAnimatedScrollProps["animatedProps"] =
      useAnimatedProps(() => ({
        scrollIndicatorInsets: {
          top: 0,
          bottom: footerHeight.get(),
          right: 1,
        },
      }));
    return (
      <AnimatedScroll
        automaticallyAdjustsScrollIndicatorInsets={false}
        id={"content"}
        width={"100%"}
        {...props}
        ref={ref}
        animatedProps={animatedProps}
        indicatorStyle={t.colorScheme === "dark" ? "white" : "black"}
      >
        {IS_WEB ? (
          <Center ignoreTabletLayoutOffset={ignoreTabletLayoutOffset}>
            {children}
          </Center>
        ) : (
          children
        )}
      </AnimatedScroll>
    );
  }),
);

const scrollViewStyles = StyleSheet.create({
  common: {
    width: "100%",
  },
  contentContainer: {
    paddingBottom: 100,
  },
});

/**
 *
 */
export const KeyboardAwareContent = React.memo(
  ({
    children,
    contentContainerStyle,
    style,
    ...props
  }: React.PropsWithChildren<ViewProps & KeyboardAwareScrollViewProps>) => (
    <KeyboardAwareScrollView
      keyboardShouldPersistTaps={"handled"}
      {...props}
      // not overridable
      contentContainerStyle={[contentContainerStyle]}
    >
      {IS_WEB ? <Center>{children}</Center> : children}
    </KeyboardAwareScrollView>
  ),
);

/**
 * Container that centers inside of content.
 */
export const Center = React.memo(
  ({
    children,
    style,
    ignoreTabletLayoutOffset,
    ...props
  }: React.PropsWithChildren<
    {} & ViewProps & { ignoreTabletLayoutOffset?: boolean }
  >) => {
    const { isWithinOffsetView } = React.useContext(ScrollbarOffsetContext);
    const ctx_value = React.useMemo<
      React.ContextType<typeof ScrollbarOffsetContext>
    >(
      () => ({
        isWithinOffsetView: false,
      }),
      [],
    );
    return (
      <YStack
        width={"100%"}
        mx={"auto"}
        $gtMd={{ maxWidth: 600 }}
        transform={[{ translateX: CENTER_COLUMN_OFFSET }]}
        {...props}
        style={style}
      >
        <ScrollbarOffsetContext.Provider value={ctx_value}>
          {children}
        </ScrollbarOffsetContext.Provider>
      </YStack>
    );
  },
);
