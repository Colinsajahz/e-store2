import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";

export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  href: string;
}

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number) {
  return `₦${price.toLocaleString("en-NG")}`;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : null;

  return (
    <article className="group relative min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white transition hover:border-gray-200 hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.badge && (
          <span className="absolute left-2 top-2 z-10 rounded bg-green-600 px-2 py-1 text-[10px] font-bold text-white">
            {product.badge}
          </span>
        )}

        {discount !== null && (
          <span className="absolute right-2 top-2 z-10 rounded bg-red-500 px-2 py-1 text-[10px] font-bold text-white">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-2 top-10 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition hover:text-red-500"
        >
          <Heart size={16} />
        </button>

        <Link href='product.href'>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-contain p-4 transition duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="p-3">
        <Link href='product.href'>
          <h3 className="line-clamp-2 min-h-10 text-xs font-medium leading-5 text-gray-700 transition hover:text-green-600 sm:text-sm">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1">
          <Star
            size={13}
            fill="currentColor"
            className="text-yellow-400"
          />

          <span className="text-xs font-semibold text-gray-700">
            {product.rating.toFixed(1)}
          </span>

          <span className="text-[10px] text-gray-400">
            ({product.reviews})
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-gray-900 sm:text-base">
            {formatPrice(product.price)}
          </span>

          {product.oldPrice && (
            <span className="text-[11px] text-gray-400 line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-2 py-2.5 text-xs font-semibold text-white transition hover:bg-green-700"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}