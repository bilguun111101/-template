import { Platform } from "react-native";
import Animated from "react-native-reanimated";
import { styled, GetProps, YStack } from "tamagui";

export const AnimatedView = styled(Animated.View, {
  name: "TamaguiAnimatedView",
});

export const AnimatedScroll = styled(Animated.ScrollView, {
  name: "TamaguiScrollAnimatedView",
});

export const ScreenOuter = styled(YStack, {
  name: "ScreenOuter",
  ...Platform.select({
    web: {
      minHeight: "100%",
    },
    native: {
      height: "100%",
    },
  }),
});

export type IScreenOuter = GetProps<typeof ScreenOuter>;
export type TAnimatedScrollProps = GetProps<typeof AnimatedScroll>;
export type TAnimatedViewProps = GetProps<typeof AnimatedView>;
