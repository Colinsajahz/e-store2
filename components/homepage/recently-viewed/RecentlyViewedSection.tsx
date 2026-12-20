"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Clock3, Star } from "lucide-react";

type RecentlyViewedProduct = {
  id: number;
  name: string;
  image: string;
  price: number;
  rating: number;
  href: string;
};

const sampleProducts: RecentlyViewedProduct[] = [
  {
    id: 1,
    name: "Samsung Galaxy Smartphone",
    image: "/images/cellphones/samsung-phone.jpg",
    price: 850000,
    rating: 4.8,
    href: "/product/samsung-galaxy",
  },
  {
    id: 2,
    name: "HP Laptop 15-inch",
    image: "/images/laptops/hp-laptop.jpg",
    price: 1250000,
    rating: 4.7,
    href: "/product/hp-laptop",
  },
  {
    id: 3,
    name: "Wireless Bluetooth Headphones",
    image: "/images/category-promotions/headphones.jpg",
    price: 65000,
    rating: 4.5,
    href: "/product/wireless-headphones",
  },
  {
    id: 4,
    name: "Digital Camera",
    image: "/images/category-promotions/camera.jpg",
    price: 420000,
    rating: 4.6,
    href: "/product/digital-camera",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

export default function RecentlyViewedSection() {
  const [products, setProducts] = useState<RecentlyViewedProduct[]>([]);

  useEffect(() => {
    // Temporary demonstration data.
    // Replace this with products retrieved from your browsing history.
    setProducts(sampleProducts);
  }, []);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mt-12 border-t border-gray-200 pt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-green-600">
            <Clock3 size={17} />
            <span className="text-xs font-semibold uppercase tracking-widest">
              Your browsing history
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            Recently Viewed
          </h2>
        </div>

        <Link
          href="/recently-viewed"
          className="text-sm font-semibold text-green-600 transition hover:text-green-700"
        >
          View history →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {products.map((product) => (
          <Link
            href={product.href}
            key={product.id}
            className="group overflow-hidden rounded-lg border border-gray-200 bg-white p-3 transition hover:border-green-500 hover:shadow-sm"
          >
            <div className="relative aspect-square overflow-hidden rounded-md bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-contain p-3 transition duration-300 group-hover:scale-105"
              />
            </div>

            <h3 className="mt-3 line-clamp-2 min-h-10 text-sm font-medium text-gray-800 group-hover:text-green-600">
              {product.name}
            </h3>

            <div className="mt-2 flex items-center gap-1 text-xs text-amber-500">
              <Star size={13} fill="currentColor" />
              <span className="font-semibold">{product.rating}</span>
            </div>

            <p className="mt-2 text-base font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}