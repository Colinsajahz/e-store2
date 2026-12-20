import LaptopsBanner from "./LaptopsBanner";
import LaptopCategoryLinks from "./LaptopCategoryLinks";

import ProductCard from "../best-sellers/ProductCard";
import type { Product } from "../../../types";

const laptopProducts: Product[] = [
  {
    id: 201,
    name: "HP Laptop 15-inch",
    image: "/images/laptops/hp-laptop.jpg",
    price: 1250000,
    oldPrice: 1380000,
    rating: 4.8,
    reviews: 86,
    badge: "Popular",
  },
  {
    id: 202,
    name: "Apple MacBook",
    image: "/images/laptops/macbook.jpg",
    price: 2850000,
    oldPrice: 3050000,
    rating: 4.9,
    reviews: 112,
    badge: "Top Deal",
  },
  {
    id: 203,
    name: "Dell Inspiron Laptop",
    image: "/images/laptops/dell-laptop.jpg",
    price: 1450000,
    oldPrice: 1580000,
    rating: 4.7,
    reviews: 64,
    badge: "New",
  },
  {
    id: 204,
    name: "Lenovo ThinkPad",
    image: "/images/laptops/lenovo-laptop.jpg",
    price: 1650000,
    oldPrice: 1780000,
    rating: 4.6,
    reviews: 49,
    badge: "Sale",
  },
];

export default function LaptopsSection() {
  return (
    <section className="mt-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Work and entertainment
          </p>

          <h2 className="mt-1 text-2xl font-bold text-gray-900">
            Laptops & Computers
          </h2>
        </div>

        <a
          href="/shop/laptops"
          className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
        >
          View all products →
        </a>
      </div>

      <LaptopsBanner />

      <div className="mt-5">
        <LaptopCategoryLinks />
      </div>

      <div className="mt-7">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">
            Popular computers
          </h3>

          <a
            href="/shop/laptops"
            className="text-sm font-medium text-gray-500 transition hover:text-blue-600"
          >
            See all
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {laptopProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}