import type { StockShortage } from "@/types/shortage";

export function mergeOrCreateShortage(
  existingShortages: StockShortage[],
  newShortage: StockShortage,
) {
  const mergeTarget = existingShortages.find(
    (shortage) =>
      shortage.productId === newShortage.productId &&
      (shortage.processStatus === "unresolved" ||
        shortage.processStatus === "planned"),
  );

  if (!mergeTarget) {
    return [...existingShortages, newShortage];
  }

  return existingShortages.map((shortage) =>
    shortage.id === mergeTarget.id
      ? {
          ...shortage,
          count: shortage.count + 1,
          lastDetectedAt: newShortage.lastDetectedAt,
        }
      : shortage,
  );
}
