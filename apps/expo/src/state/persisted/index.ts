import { logger } from "#/logger";
import { defaults, Schema, tryParse, tryStringfy } from "./schema";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { normalizeData } from "./util";
import { PersistedApi } from "./types";

const ARIS_STORAGE = "ARIS_STORAGE";

let _state: Schema = defaults;

export async function init() {
  const stored = await readFromStorage();
  console.log("stored:::::        ", stored);
  if (stored) _state = stored;
}

init satisfies PersistedApi["init"];

export function get<K extends keyof Schema>(key: K) {
  return _state[key];
}

get satisfies PersistedApi["get"];

export async function write<K extends keyof Schema>(
  key: K,
  value: Schema[K],
): Promise<void> {
  _state = normalizeData({
    ..._state,
    [key]: value,
  });

  await writeToStorage(_state);
}

write as PersistedApi["write"];

export function onUpdate<K extends keyof Schema>(
  _key: K,
  _cb: (value: Schema[K]) => void,
): () => void {
  return () => {};
}
onUpdate satisfies PersistedApi["onUpdate"];

export async function clearStorage() {
  try {
    await AsyncStorage.removeItem(ARIS_STORAGE);
  } catch (e) {
    logger.error(`persisted state: failed to clear storage`, {
      message: e,
    });
  }
}

clearStorage satisfies PersistedApi["clearStorage"];

async function writeToStorage(value: Schema) {
  const rawData = tryStringfy(value);
  if (rawData) {
    try {
      await AsyncStorage.setItem(ARIS_STORAGE, rawData);
    } catch (e) {
      logger.error(`persisted state: failed to writing root state to storage`, {
        message: e,
      });
    }
  }
}

export async function readFromStorage(): Promise<Schema | undefined> {
  let rawData: string | null = null;

  try {
    rawData = await AsyncStorage.getItem(ARIS_STORAGE);
  } catch (e) {
    logger.error(`persisted state: failed to reading root state from storage`, {
      message: e,
    });
  }

  if (rawData) {
    const parsed = tryParse(rawData);
    if (parsed) return normalizeData(parsed);
  }
}
