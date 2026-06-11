export type StockStatus = "out_of_stock" | "low_stock" | "needs_review";

export type ShortageProcessStatus =
  | "unresolved"
  | "planned"
  | "completed"
  | "unavailable";

export type StockShortage = {
  id: string;
  productId: string;
  stockStatus: StockStatus;
  processStatus: ShortageProcessStatus;
  firstDetectedAt: string;
  lastDetectedAt: string;
  count: number;
  priorityScore: number;
};
