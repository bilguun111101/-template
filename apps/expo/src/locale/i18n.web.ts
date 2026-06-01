import { useEffect } from "react";
import { i18n } from "@lingui/core";

import { sanitizeAppLanguageSetting } from "#/locale/helpers";
import { APP_LANGUAGE_TYPES } from "#/locale/languages";
import { useLanguagePrefs } from "#/state/preferences";

/**
 * We do a dynamic import of just the catalog that we need
 */
export async function dynamicActivate(locale: APP_LANGUAGE_TYPES) {
  let mod: any;

  switch (locale) {
    case APP_LANGUAGE_TYPES.en_GB: {
      mod = await import(`./locales/en-GB/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.es: {
      mod = await import(`./locales/es/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.fr: {
      mod = await import(`./locales/fr/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.ja: {
      mod = await import(`./locales/ja/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.ru: {
      mod = await import(`./locales/ru/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.tr: {
      mod = await import(`./locales/tr/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.zh_CN: {
      mod = await import(`./locales/zh-CN/messages`);
      break;
    }
    case APP_LANGUAGE_TYPES.zh_TW: {
      mod = await import(`./locales/zh-TW/messages`);
      break;
    }
    default: {
      mod = await import(`./locales/en/messages`);
      break;
    }
  }

  i18n.load(locale, mod.messages);
  i18n.activate(locale);
}

export function useLocaleLanguage() {
  const { appLanguage } = useLanguagePrefs();
  useEffect(() => {
    const sanitizedLanguage = sanitizeAppLanguageSetting(appLanguage);

    document.documentElement.lang = sanitizedLanguage;
    dynamicActivate(sanitizedLanguage);
  }, [appLanguage]);
}
