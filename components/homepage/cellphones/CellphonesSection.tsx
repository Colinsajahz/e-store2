import CellphonesBanner from "./CellphoneBanner";
import CellphoneCategoryLinks from "./CellphoneCategoryLinks";

import ProductCard from "../best-sellers/ProductCard";
import type { Product } from "../../../types";


const cellphoneProducts: Product[] = [
    
  {
    id: 101,
    name: "Samsung Galaxy Smartphone",
    image: "/images/cellphones/samsung-phone.jpg",
    price: 850000,
    oldPrice: 920000,
    rating: 4.8,
    reviews: 124,
    badge: "Popular",
  },
  {
    id: 102,
    name: "Apple iPhone",
    image: "/images/cellphones/iphone.jpg",
    price: 1450000,
    oldPrice: 1550000,
    rating: 4.9,
    reviews: 98,
    badge: "Top Deal",
  },
  {
    id: 103,
    name: "Android Tablet",
    image: "/images/cellphones/android-tablet.jpg",
    price: 420000,
    oldPrice: 470000,
    rating: 4.6,
    reviews: 76,
    badge: "New",
  },
  {
    id: 104,
    name: "Wireless Mobile Earbuds",
    image: "/images/cellphones/wireless-earbuds.jpg",
    price: 65000,
    oldPrice: 78000,
    rating: 4.5,
    reviews: 52,
    badge: "Sale",
  },
];

export default function CellphonesSection() {
  return (
    <section className="mt-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-green-600">
            Explore our collection
          </p>

          {/* <h2 className="mt-1 text-2xl font-bold text-gray-900">
            Cellphones & Tablets
          </h2> */}
        </div>

        <a
          href="/shop/cellphones"
          className="text-sm font-semibold text-green-600 transition hover:text-green-700"
        >
          View all products →
        </a>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">

      <CellphonesBanner />

      <div className="mt-5">
        <CellphoneCategoryLinks />
      </div>
      </div>


      <div className="mt-7">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">
            Popular mobile devices
          </h3>

          <a
            href="/shop/cellphones"
            className="text-sm font-medium text-gray-500 hover:text-green-600"
          >
            See all
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {cellphoneProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}