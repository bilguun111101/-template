import { ColorSchemeName, useColorScheme } from "react-native";
import { useThemePrefs } from "#/state/shell/color-mode";
import { dark, dim, light } from "../themes";
import { IS_WEB } from "#/env/common";
import React from "react";
import { ThemeName } from "../types";

export function uesColorModeTheme(): ThemeName {
  const theme = useThemeName();
  React.useLayoutEffect(() => {
    updateDocument(theme);
  }, [theme]);
  return theme;
}

export function useThemeName(): ThemeName {
  const colorScheme = useColorScheme();
  const { darkTheme, colorMode } = useThemePrefs();

  return getThemeName(
    colorScheme,
    colorMode,
    darkTheme as ThemeName | undefined,
  );
}

function getThemeName(
  colorScheme: ColorSchemeName,
  colorMode: "system" | "dark" | "light",
  darkTheme?: ThemeName,
): ThemeName {
  if (
    (colorMode === "system" && colorScheme === "light") ||
    colorMode === "light"
  ) {
    return "light";
  }
  return darkTheme || "dim";
}

function updateDocument(theme: ThemeName) {
  if (IS_WEB && typeof window !== "undefined") {
    const html = window.document.documentElement;
    const meta = window.document.querySelector('meta[name="theme-color"]');

    html.classList = html.className.replace(/(theme)--\w+/g, "");
    html.classList.add(`theme--${theme}`);

    meta?.setAttribute("content", getBackgroundColor(theme));
  }
}

export function getBackgroundColor(theme: ThemeName): string {
  switch (theme) {
    case "dim":
      return dim.atoms.bg.backgroundColor;
    case "light":
      return light.atoms.bg.backgroundColor;
    case "dark":
      return dark.atoms.bg.backgroundColor;
    default:
      return light.atoms.bg.backgroundColor;
  }
}
