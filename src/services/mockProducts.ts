import type { Product } from "@/types/product";

export const mockProducts: Product[] = [
  {
    id: "mock-product-1",
    name: "Basic White T-Shirt",
    category: "Apparel",
    optionText: "White / M",
    price: 19000,
    displayLocation: "Front shelf A",
    salesStatus: "active",
    lowStockThreshold: 3,
    isPriority: true,
  },
  {
    id: "mock-product-2",
    name: "Black Cotton Cap",
    category: "Accessories",
    optionText: "Black",
    price: 15000,
    displayLocation: "Wall rack B",
    salesStatus: "active",
    lowStockThreshold: 2,
    isPriority: false,
  },
  {
    id: "mock-product-3",
    name: "Canvas Tote Bag",
    category: "Bags",
    optionText: "Natural",
    price: 24000,
    displayLocation: "Checkout display",
    salesStatus: "active",
    lowStockThreshold: 4,
    isPriority: true,
  },
];
