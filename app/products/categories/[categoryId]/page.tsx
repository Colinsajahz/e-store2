
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

import api from "../../../api/axios";
import ProductCard from "../../../../components/products/productCard";
import type { Product } from "../../../../types";
import Link from "next/link";

const categories = [
  { id: 1, name: "Cell Phones", slug: "cellphones" },
  { id: 2, name: "Laptops & Computers", slug: "computers laptops" },
  { id: 3, name: "Tablets", slug: "tablets" },
  { id: 4, name: "Audio & Sounds", slug: "audio" },
  { id: 5, name: "Cameras & Photography", slug: "cameras" },
  { id: 6, name: "Gaming", slug: "gaming" },
  { id: 7, name: "Smart Watches", slug: "smart" },
  { id: 8, name: "TV & Home Theatre", slug: "electronics" },
  { id: 9, name: "accessorie", slug: "accessories" },
  { id: 10, name: "Office Equipments", slug: "Office" },
];

export default function CategoryPage() {
  const params = useParams();
  const categoryId = Number(
    String(params.categoryId).split("-")[0]
  );

  const category = categories.find(
    (item) => item.id === categoryId
  );

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!category) {
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products", {
          params: {
            categoryId,
          },
        });

        const data = response.data;

        setProducts(
          Array.isArray(data) ? data : data.products ?? []
        );

      } catch (err) {
        console.error("Category products error:", err);

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
            "Unable to load category products."
          );
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId, category]);

  if (!category) {
    return (
      <main className="min-h-screen p-10">
        <h1 className="text-2xl font-bold">
          Category Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Category Banner */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-12">

          <p className="text-sm text-green-600 mb-3">
            <Link href="/">Home </Link> / <Link href="/products">Products </Link> / <Link href="/products/categories">Categories </Link> / {category.name}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {category.name}
          </h1>

          <p className="text-gray-500 mt-3">
            Explore our {category.name} collection.
          </p>

        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-gray-900">
            {category.name} Products
          </h2>

          <span className="text-sm text-gray-500">
            {products.length} Products
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading products...
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-500">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center text-gray-500">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>

    </main>
  );
}
