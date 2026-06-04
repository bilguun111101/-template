import { AccessibilityInfo } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { uesColorModeTheme } from "#/alf/util/use-color-mode-theme";
import { ThemeEnum } from "#/lib/context";
import * as SplashScreen from "expo-splash-screen";
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { View, YStack } from "tamagui";
import { AnimatedView } from "./Tamagui";

export function Splash({
  children,
  isReady: _isReady,
}: React.PropsWithChildren<{ isReady: boolean }>) {
  const insets = useSafeAreaInsets();
  const isReady = _isReady;
  const colorSchema = uesColorModeTheme();
  const isDarkMode = colorSchema === ThemeEnum.DARK;

  const intro = useSharedValue(0);
  const outroApp = useSharedValue(0);
  const outroAppOpacity = useSharedValue(0);
  const outroLogo = useSharedValue(0);

  const [isAnimationComplete, setIsAnimationComplete] = React.useState(false);
  const [isImageLoaded, setIsImageLoaded] = React.useState(false);
  const [isLayoutReady, setIsLayoutReady] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState<boolean | undefined>(
    false,
  );

  const onFinish = React.useCallback(() => setIsAnimationComplete(true), []);
  const onLayout = React.useCallback(() => setIsLayoutReady(true), []);
  const onLoadEnd = React.useCallback(() => setIsImageLoaded(true), []);

  const appAnimation = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: interpolate(outroApp.get(), [0, 1], [1.1, 1], "clamp") },
      ],
      opacity: interpolate(
        outroAppOpacity.get(),
        [0, 0.1, 0.2, 1],
        [0, 0, 1, 1],
        "clamp",
      ),
    };
  });

  React.useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync().then(() => {
        // console.log("SplashScreen.hideAsync()");
        intro.set(() =>
          withTiming(1, { duration: 400, easing: Easing.cubic }, async () => {
            outroLogo.set(() =>
              withTiming(
                1,
                { duration: 1200, easing: Easing.in(Easing.cubic) },
                () => runOnJS(onFinish)(),
              ),
            );
            outroApp.set(() =>
              withTiming(1, {
                duration: 1200,
                easing: Easing.inOut(Easing.cubic),
              }),
            );
            outroAppOpacity.set(() =>
              withTiming(1, {
                duration: 1200,
                easing: Easing.in(Easing.cubic),
              }),
            );
          }),
        );
      });
    }
  }, [isReady]);

  React.useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  return (
    <YStack flex={1} onLayout={onLayout}>
      {!isAnimationComplete && <></>}
      {isReady && (
        <React.Fragment>
          <AnimatedView style={appAnimation} flex={1}>
            {children}
          </AnimatedView>
        </React.Fragment>
      )}
    </YStack>
  );
}
