
"use client";

import Image from "next/image";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">

      <div className="product-image relative">

        {product.discount && (
          <span className="product-badge">
            {product.discount}
          </span>
        )}

        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 20vw"
          className="object-contain"
        />

      </div>

      <div className="product-details">

        <h3>{product.name}</h3>

        <div className="product-price">
          <strong>
            ${product.price.toLocaleString()}
          </strong>

          {product.oldPrice && (
            <del>
              ${product.oldPrice.toLocaleString()}
            </del>
          )}
        </div>

        <span className={product.inStock ? "in-stock" : "out-stock"}>
          ● {product.inStock ? "In Stock" : "Out of Stock"}
        </span>

      </div>

    </article>
  );
}
