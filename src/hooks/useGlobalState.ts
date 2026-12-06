import { useCallback } from "preact/hooks";
import { useSyncExternalStore } from "preact/compat";
import type { GlobalState } from "../lib/global-state";

export function useGlobalState<T extends Record<string, any>>(
  globalState: GlobalState<T>
) {
  const snapshot = useSyncExternalStore(
    useCallback((cb: () => void) => globalState.subscribe(cb), [globalState]),
    () => globalState.snapshot()
  );

  return { snapshot, globalState };
}
