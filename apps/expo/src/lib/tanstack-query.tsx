import { View, Text } from "react-native";
import React from "react";
import { OmitKeyof, QueryClient } from "@tanstack/react-query";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  PersistQueryClientOptions,
  PersistQueryClientProvider,
  PersistQueryClientProviderProps,
} from "@tanstack/react-query-persist-client";

export const labelersDetailedInfoQueryKeyRoot = "labelers-detailed-info";
const STORED_CACHE_QUERY_KEY_ROOTS = [labelersDetailedInfoQueryKeyRoot];

export function QueryProvider({
  userId,
  children,
}: React.PropsWithChildren<{ userId?: string }>) {
  return (
    <QueryProviderInner userId={userId} key={userId}>
      {children}
    </QueryProviderInner>
  );
}

const dehydrateOptions: PersistQueryClientProviderProps["persistOptions"]["dehydrateOptions"] =
  {
    shouldDehydrateQuery(query) {
      return STORED_CACHE_QUERY_KEY_ROOTS.includes(String(query.queryKey[0]));
    },
    shouldDehydrateMutation() {
      return false;
    },
  };

function QueryProviderInner({
  userId,
  children,
}: React.PropsWithChildren<{ userId?: string }>) {
  const initialUserId = React.useRef(userId);
  if (userId !== initialUserId.current)
    throw Error(
      "Something is very wrong. Expected userId to be stable due to key above.",
    );

  const [queryClient, _setQueryClient] = React.useState(() =>
    createQueryClient(),
  );
  const [persistOptions, _setPersistOptions] = React.useState<
    OmitKeyof<PersistQueryClientOptions, "queryClient">
  >(() => {
    const asyncPersistor = createAsyncStoragePersister({
      key: `queryClient-${userId || "logget-out"}`,
      storage: AsyncStorage,
    });
    return {
      persister: asyncPersistor,
      dehydrateOptions,
    };
  });

  return (
    <PersistQueryClientProvider
      persistOptions={persistOptions}
      client={queryClient}
    >
      {children}
    </PersistQueryClientProvider>
  );
}

function createQueryClient() {
  return new QueryClient();
}
