// "use client";

// import { useMemo, useState } from "react";


// import Footer from "../../components/footer/Footer";

// import ProductCard from "../../components/products/productCard";
// import FilterSidebar from "../../components/common/FilterSidebar";
// import ProductSort from "../../components/common/ProductSort";
// import Pagination from "../../components/common/Pagination";

// import { Product } from "../../types";

// const products: Product[] = [
//   {
//     id: 1,
//     name: "Classic White Sneakers",
//     price: 89,
//     oldPrice: 120,
//     image: "/images/product-1.jpg",
//     category: "Shoes",
//     rating: 4.8,
//     reviews: 120,
//     isNew: true,
//   },
//   {
//     id: 2,
//     name: "Luxury Leather Bag",
//     price: 120,
//     image: "/images/product-2.jpg",
//     category: "Bags",
//     rating: 4.5,
//     reviews: 85,
//   },
//   {
//     id: 3,
//     name: "Casual Cotton Shirt",
//     price: 45,
//     image: "/images/product-3.jpg",
//     category: "Clothing",
//     rating: 4.7,
//     reviews: 60,
//   },
//   {
//     id: 4,
//     name: "Classic Wrist Watch",
//     price: 150,
//     image: "/images/product-4.jpg",
//     category: "Accessories",
//     rating: 4.9,
//     reviews: 200,
//   },
//   {
//     id: 5,
//     name: "Black Running Shoes",
//     price: 75,
//     image: "/images/product-5.jpg",
//     category: "Shoes",
//     rating: 4.6,
//     reviews: 90,
//   },
//   {
//     id: 6,
//     name: "Leather Handbag",
//     price: 180,
//     image: "/images/product-6.jpg",
//     category: "Bags",
//     rating: 4.9,
//     reviews: 140,
//   },
//   {
//     id: 7,
//     name: "Denim Jacket",
//     price: 95,
//     image: "/images/product-7.jpg",
//     category: "Clothing",
//     rating: 4.5,
//     reviews: 70,
//   },
//   {
//     id: 8,
//     name: "Fashion Sunglasses",
//     price: 35,
//     image: "/images/product-8.jpg",
//     category: "Accessories",
//     rating: 4.4,
//     reviews: 50,
//   },
// ];

// const PRODUCTS_PER_PAGE = 6;

// export default function ProductsPage() {
//   const [category, setCategory] = useState("All");
//   const [maxPrice, setMaxPrice] = useState(500);
//   const [sort, setSort] = useState("default");
//   const [currentPage, setCurrentPage] = useState(1);

//   const filteredProducts = useMemo(() => {
//     let result = products.filter((product) => {
//       const matchesCategory =
//         category === "All" || product.category === category;

//       const matchesPrice = product.price <= maxPrice;

//       return matchesCategory && matchesPrice;
//     });

//     if (sort === "price-low") {
//       result.sort((a, b) => a.price - b.price);
//     } else if (sort === "price-high") {
//       result.sort((a, b) => b.price - a.price);
//     } else if (sort === "name") {
//       result.sort((a, b) => a.name.localeCompare(b.name));
//     }

//     return result;
//   }, [category, maxPrice, sort]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
//   );

//   const safePage = Math.min(currentPage, totalPages);

//   const displayedProducts = filteredProducts.slice(
//     (safePage - 1) * PRODUCTS_PER_PAGE,
//     safePage * PRODUCTS_PER_PAGE
//   );

//   return (
//     <>

//       <main className="max-w-7xl mx-auto px-5 py-12">

//         <div className="mb-10">
//           <h1 className="text-4xl font-bold">
//             Our Products
//           </h1>

//           <p className="text-gray-500 mt-3">
//             Discover our latest products and collections.
//           </p>
//         </div>

//         <div className="flex flex-col md:flex-row gap-8">

//           <FilterSidebar
//             onCategoryChange={(value) => {
//               setCategory(value);
//               setCurrentPage(1);
//             }}
//             onPriceChange={(value) => {
//               setMaxPrice(value);
//               setCurrentPage(1);
//             }}
//           />

//           <section className="flex-1">

//             <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">

//               <p className="text-gray-500">
//                 Showing {displayedProducts.length} of{" "}
//                 {filteredProducts.length} products
//               </p>

//               <ProductSort
//                 onSortChange={(value) => {
//                   setSort(value);
//                   setCurrentPage(1);
//                 }}
//               />

//             </div>

//             {displayedProducts.length > 0 ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//                 {displayedProducts.map((product) => (
//                   <ProductCard
//                     key={product.id}
//                     product={product}
//                   />
//                 ))}

//               </div>
//             ) : (
//               <div className="text-center py-20">
//                 <h2 className="text-xl font-semibold">
//                   No products found
//                 </h2>

//                 <p className="text-gray-500 mt-2">
//                   Try changing your filters.
//                 </p>
//               </div>
//             )}

//             <Pagination
//               currentPage={safePage}
//               totalPages={totalPages}
//               onPageChange={setCurrentPage}
//             />

//           </section>

//         </div>

//       </main>

//       <Footer />
//     </>
//   );
// }



"use client";

import { useProducts } from "@/hooks/useProducts";

export default function ProductsPage() {
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useProducts();

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">
        Our Products
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {products?.map((product) => (
          <div
            key={product.id}
            className="rounded-lg border p-4"
          >
            <h2 className="font-semibold">
              {product.name}
            </h2>

            <p className="text-gray-500">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}