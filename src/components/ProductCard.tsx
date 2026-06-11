import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="panel">
      <h2>{product.name}</h2>
      <p>
        {product.category}
        {product.optionText ? ` / ${product.optionText}` : ""}
      </p>
    </article>
  );
}
