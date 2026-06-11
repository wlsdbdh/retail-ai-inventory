import type { StockShortage } from "@/types/shortage";

type ShortageTableProps = {
  shortages: StockShortage[];
};

export function ShortageTable({ shortages }: ShortageTableProps) {
  return (
    <div className="panel">
      <h2>부족 재고</h2>
      <p>현재 표시할 부족 재고 {shortages.length}건이 준비되어 있습니다.</p>
    </div>
  );
}
