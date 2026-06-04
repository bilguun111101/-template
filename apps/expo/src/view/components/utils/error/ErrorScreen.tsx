import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "#/lib/context";
import { useLingui } from "@lingui/react/macro";
import * as Layout from "#/components/Layout";

export function ErrorScreen({
  showHeader,
  onPressTryAgain,
  title,
  detail,
  testID,
  message,
}: {
  showHeader?: boolean;
  onPressTryAgain?(): void;
  title: string;
  detail?: string;
  testID?: string;
  message: string;
}) {
  const t = useTheme();
  const { _ } = useLingui();
  return (
    <View>
      <Text>ErrorScreen</Text>
    </View>
  );
}
