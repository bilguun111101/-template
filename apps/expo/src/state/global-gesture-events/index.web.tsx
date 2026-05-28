export function GlobalGestureEventsProvider({
  children,
}: React.PropsWithChildren<{}>) {
  throw new Error(
    "'GlobalGestureEventsProvider' This provider is not supported on web.",
  );
  return children;
}

export function useGlobalGestureEvents() {
  throw new Error(
    "'useGlobalGestureEvents' This hook is not supported on web.",
  );
}
