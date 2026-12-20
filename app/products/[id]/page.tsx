"use client";

import { useParams, useRouter } from "next/navigation";

import Footer from "../../../components/footer/Footer";
// import ProductDetails from "@/components/products/ProductDetails";
import ProductGrid from "../../../components/products/productGrid";

import { Product } from "../../../types";
import ProductCard from "../../../components/products/productCard";

const products: Product[] = [
  {
    id: 1,
    name: "Classic White Sneakers",
    price: 89,
    oldPrice: 120,
    image: "/images/product-1.jpg",
    category: "Shoes",
    rating: 4.8,
    reviews: 120,
    description:
      "A stylish and comfortable pair of sneakers suitable for everyday wear.",
  },
  {
    id: 2,
    name: "Luxury Leather Bag",
    price: 120,
    image: "/images/product-2.jpg",
    category: "Bags",
    rating: 4.5,
    reviews: 85,
  },
];

export default function SingleProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const product = products.find(
    (item) => item.id === Number(params.id)
  );

  const handleAddToCart = (
    product: Product,
    quantity: number,
    color: string,
    size: string
  ) => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    existingCart.push({
      product,
      quantity,
      color,
      size,
    });

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    alert("Product added to cart!");

    router.push("/cart");
  };

  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Product Not Found
          </h1>

          <button
            onClick={() => router.push("/products")}
            className="bg-black text-white px-6 py-3 mt-5 rounded"
          >
            Back to Products
          </button>
        </div>
      </main>
    );
  }

  const relatedProducts = products.filter(
    (item) => item.id !== product.id
  );

  return (
    <>

      <main className="max-w-7xl mx-auto px-5 py-12">

        <div className="mb-8 text-sm text-gray-500">
          Home / Products / {product.name}
        </div>

        <ProductCard
          product={product}
          onAddToCart={handleAddToCart}
        />

        <section className="mt-24">

          <h2 className="text-3xl font-bold mb-8">
            Related Products
          </h2>

          <ProductGrid products={relatedProducts} />

        </section>

      </main>

      <Footer />
    </>
  );
}