import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";

const deal = {
  name: "Premium Wireless Headphones",
  image: "/images/deals/featured-headphones.jpg",
  price: 89999,
  oldPrice: 129999,
  discount: 30,
  rating: 4.8,
  reviews: 126,
  stock: 12,
  totalStock: 30,
};

function formatPrice(price: number) {
  return `₦${price.toLocaleString("en-NG")}`;
}

export default function FeaturedDeal() {
  const stockPercentage = (deal.stock / deal.totalStock) * 100;

  return (
    <div className="grid grid-cols-1 gap-6 rounded-md border border-gray-200 bg-white p-4 sm:grid-cols-2 sm:p-6">
      <Link
        href="/products/premium-wireless-headphones"
        className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-md bg-gray-50"
      >
        <span className="absolute left-3 top-3 z-10 rounded bg-red-500 px-3 py-1 text-xs font-bold text-white">
          -{deal.discount}%
        </span>

        <div className="relative h-64 w-full">
          <Image
            src={deal.image}
            alt={deal.name}
            fill
            sizes="(max-width: 640px) 100vw, 40vw"
            className="object-contain p-4"
          />
        </div>
      </Link>

      <div className="flex flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-green-600">
          Featured Deal
        </p>

        <Link
          href="/products/premium-wireless-headphones"
          className="mt-2 text-xl font-bold text-gray-900 transition hover:text-green-600"
        >
          {deal.name}
        </Link>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={15} fill="currentColor" />
            <span className="text-sm font-semibold text-gray-700">
              {deal.rating}
            </span>
          </div>

          <span className="text-xs text-gray-400">
            ({deal.reviews} reviews)
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="text-2xl font-extrabold text-green-600">
            {formatPrice(deal.price)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            {formatPrice(deal.oldPrice)}
          </span>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-gray-500">Available stock</span>

            <span className="font-semibold text-gray-800">
              {deal.stock} left
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500"
              style={{ width: `${stockPercentage}%` }}
            />
          </div>
        </div>

        <Link
          href="/products/premium-wireless-headphones"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          <ShoppingCart size={17} />
          Shop This Deal
        </Link>
      </div>
    </div>
  );
}