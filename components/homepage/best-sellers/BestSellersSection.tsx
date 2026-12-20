"use client";

import Link from "next/link";
import { useState } from "react";

import ProductTabs, { type ProductTab } from "./ProductTabs";
import ProductGrid from "./ProductGrid";
import type { Product } from "./ProductCard";

const productsByTab: Record<ProductTab, Product[]> = {
  "Best Sellers": [
    {
      id: 1,
      name: "Samsung Galaxy Smartphone",
      image: "/images/products/samsung-phone.jpg",
      price: 850000,
      oldPrice: 920000,
      rating: 4.8,
      reviews: 124,
      badge: "Best Seller",
      href: "/products/samsung-galaxy",
    },
    {
      id: 2,
      name: "Apple MacBook Laptop",
      image: "/images/products/macbook.jpg",
      price: 1850000,
      rating: 4.9,
      reviews: 89,
      href: "/products/macbook",
    },
    {
      id: 3,
      name: "Wireless Bluetooth Headphones",
      image: "/images/products/headphones.jpg",
      price: 125000,
      oldPrice: 150000,
      rating: 4.7,
      reviews: 76,
      href: "/products/headphones",
    },
    {
      id: 4,
      name: "Premium Smart Watch",
      image: "/images/products/smartwatch.jpg",
      price: 95000,
      rating: 4.6,
      reviews: 54,
      badge: "Popular",
      href: "/products/smartwatch",
    },
    {
      id: 5,
      name: "Professional Gaming Laptop",
      image: "/images/products/gaming-laptop.jpg",
      price: 2250000,
      oldPrice: 2400000,
      rating: 4.9,
      reviews: 42,
      href: "/products/gaming-laptop",
    },
  ],

  "New In": [
    {
      id: 6,
      name: "Latest Android Smartphone",
      image: "/images/products/new-phone.jpg",
      price: 950000,
      rating: 4.8,
      reviews: 18,
      badge: "New",
      href: "/products/new-phone",
    },
    {
      id: 7,
      name: "Ultra Slim Laptop",
      image: "/images/products/slim-laptop.jpg",
      price: 1750000,
      rating: 4.7,
      reviews: 12,
      badge: "New",
      href: "/products/slim-laptop",
    },
    {
      id: 8,
      name: "Wireless Earbuds",
      image: "/images/products/earbuds.jpg",
      price: 75000,
      rating: 4.6,
      reviews: 21,
      href: "/products/earbuds",
    },
    {
      id: 9,
      name: "Smart Fitness Watch",
      image: "/images/products/fitness-watch.jpg",
      price: 110000,
      rating: 4.5,
      reviews: 16,
      href: "/products/fitness-watch",
    },
    {
      id: 10,
      name: "Portable Bluetooth Speaker",
      image: "/images/products/speaker.jpg",
      price: 65000,
      rating: 4.8,
      reviews: 25,
      href: "/products/speaker",
    },
  ],

  Popular: [
    {
      id: 11,
      name: "Apple iPhone Smartphone",
      image: "/images/products/iphone.jpg",
      price: 1450000,
      rating: 4.9,
      reviews: 215,
      badge: "Popular",
      href: "/products/iphone",
    },
    {
      id: 12,
      name: "Dell Business Laptop",
      image: "/images/products/dell-laptop.jpg",
      price: 1350000,
      rating: 4.7,
      reviews: 105,
      href: "/products/dell-laptop",
    },
    {
      id: 13,
      name: "Gaming Headset",
      image: "/images/products/gaming-headset.jpg",
      price: 95000,
      rating: 4.8,
      reviews: 88,
      href: "/products/gaming-headset",
    },
    {
      id: 14,
      name: "Tablet Device",
      image: "/images/products/tablet.jpg",
      price: 650000,
      rating: 4.6,
      reviews: 67,
      href: "/products/tablet",
    },
    {
      id: 15,
      name: "Wireless Computer Mouse",
      image: "/images/products/mouse.jpg",
      price: 35000,
      rating: 4.5,
      reviews: 91,
      href: "/products/mouse",
    },
  ],
};

export default function BestSellersSection() {
  const [activeTab, setActiveTab] = useState<ProductTab>("Best Sellers");

  const products = productsByTab[activeTab];

  return (
    <section className="py-8">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Our Products
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Discover products selected for you.
          </p>
        </div>

        <Link
          href="/shop"
          className="text-sm font-semibold text-green-600 hover:text-green-700"
        >
          View All Products
        </Link>
      </div>

      <ProductTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mt-5">
        <ProductGrid products={products} />
      </div>
    </section>
  );
}