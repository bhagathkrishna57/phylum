import { createContext, useContext, useState, type ReactNode } from "react";
import { batches, type Batch } from "./study";

type BatchStateValue = {
  activeBatchId: string;
  setActiveBatchId: (id: string) => void;
  activeBatch: Batch;
  starredIds: string[];
  toggleStar: (id: string) => boolean;
  expiredDismissed: boolean;
  dismissExpired: () => void;
};

const defaultBatchId = batches[0]!.id;
const defaultStarred = batches.filter((b) => b.defaultStarred).map((b) => b.id);

const BatchStateContext = createContext<BatchStateValue>({
  activeBatchId: defaultBatchId,
  setActiveBatchId: () => {},
  activeBatch: batches[0]!,
  starredIds: defaultStarred,
  toggleStar: () => false,
  expiredDismissed: false,
  dismissExpired: () => {},
});

/** Shared client state for the active batch, starred batches, and dismissed alert. */
export function BatchStateProvider({ children }: { children: ReactNode }) {
  const [activeBatchId, setActiveBatchId] = useState<string>(defaultBatchId);
  const [starredIds, setStarredIds] = useState<string[]>(defaultStarred);
  const [expiredDismissed, setExpiredDismissed] = useState(false);

  const activeBatch = batches.find((b) => b.id === activeBatchId) ?? batches[0]!;

  function toggleStar(id: string): boolean {
    const willStar = !starredIds.includes(id);
    setStarredIds((prev) => (willStar ? [...prev, id] : prev.filter((x) => x !== id)));
    return willStar;
  }

  return (
    <BatchStateContext.Provider
      value={{
        activeBatchId,
        setActiveBatchId,
        activeBatch,
        starredIds,
        toggleStar,
        expiredDismissed,
        dismissExpired: () => setExpiredDismissed(true),
      }}
    >
      {children}
    </BatchStateContext.Provider>
  );
}

export function useBatchState() {
  return useContext(BatchStateContext);
}
