
import type { Product } from "../../../data/products";
import { Button } from "../Button/Button";
import "./ProductCard.scss";

interface Props {
  product?: Product;
  quantity?: number;
  loading?: boolean;
  disabled?: boolean;
  onAdd?: (product: Product) => void;
}

export function ProductCard({
  product,
  quantity = 0,
  loading,
  disabled,
  onAdd,
}: Props) {
  if (loading || !product)
    return (
      <div className="product product--skeleton" aria-label="Loading product" />
    );
  const off = disabled || product.outOfStock;
  return (
    <article
      className={`product ${quantity ? "is-in-cart" : ""} ${off ? "is-disabled" : ""}`}
    >
      <div
        className="product__media"
        style={{ background: `var(--tint-${product.tint})` }}
      >
        {product.image ? (
          <img src={product.image} alt="" />
        ) : (
          <span aria-hidden>{product.icon}</span>
        )}
      </div>
      <h3>{product.name}</h3>
      <p>{product.outOfStock ? "Out of stock" : product.category}</p>
      <footer>
        <strong>₹{product.price}</strong>
        <Button
          variant="soft"
          disabled={off}
          aria-label={`Add ${product.name}`}
          onClick={() => onAdd?.(product)}
        >
          +
        </Button>
      </footer>
    </article>
  );
}
