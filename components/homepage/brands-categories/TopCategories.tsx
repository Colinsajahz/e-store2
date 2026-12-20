import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Smartphones",
    image: "/images/categories/smartphones.jpg",
    href: "/smartphones",
  },
  {
    name: "Laptops",
    image: "/images/categories/laptops.jpg",
    href: "/laptops",
  },
  {
    name: "Headphones",
    image: "/images/categories/headphones.jpg",
    href: "/headphones",
  },
  // {
  //   name: "Smart Watches",
  //   image: "/images/categories/watches.jpg",
  //   href: "/smart-watches",
  // },
  {
    name: "PC Gaming",
    image: "/images/categories/gaming.jpg",
    href: "/gaming",
  },
];

export default function TopCategories() {
  return (
    <section className="py-6 bg-white rounded-2xl px-4">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
          Top Categories
        </h2>

        <Link
          href="/categories"
          className="text-xs font-semibold text-green-600 hover:text-green-700 sm:text-sm"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className="group overflow-hidden rounded-md border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-square overflow-hidden bg-gray-50">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, 16vw"
                className="object-contain p-4 transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="px-2 py-3 text-center">
              <h3 className="text-sm font-semibold text-gray-800 group-hover:text-green-600">
                {category.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}