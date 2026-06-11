export type Product = {
  id: string;
  name: string;
  category: string;
  optionText?: string;
  price?: number;
  displayLocation?: string;
  salesStatus: "active" | "inactive";
  lowStockThreshold: number;
  isPriority: boolean;
};
