import { I18nProvider as DefaultI18nProvider } from "@lingui/react";
import { i18n } from "@lingui/core";
import React from "react";

export default function I18nProvider({}: React.PropsWithChildren<{}>) {
  return <DefaultI18nProvider i18n={i18n}></DefaultI18nProvider>;
}
