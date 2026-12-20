import Image from "next/image";
import Link from "next/link";

const brands = [
  {
    name: "Samsung",
    image: "/images/brands/samsung.png",
    href: "/brands/samsung",
  },
  {
    name: "Apple",
    image: "/images/brands/apple.png",
    href: "/brands/apple",
  },
  {
    name: "HP",
    image: "/images/brands/hp.png",
    href: "/brands/hp",
  },
  {
    name: "Dell",
    image: "/images/brands/dell.png",
    href: "/brands/dell",
  },
  {
    name: "Lenovo",
    image: "/images/brands/lenovo.png",
    href: "/brands/lenovo",
  },
  {
    name: "Sony",
    image: "/images/brands/sony.png",
    href: "/brands/sony",
  },
  {
    name: "acer",
    image: "/images/brands/acer.png",
    href: "/brands/acer",
  },
  {
    name: "msi",
    image: "/images/brands/msi.png",
    href: "/brands/msi",
  },
  {
    name: "sonex",
    image: "/images/brands/sonex.png",
    href: "/brands/sonex",
  },
  {
    name: "tecno",
    image: "/images/brands/tecno.png",
    href: "/brands/tecno",
  },
];

export default function FeaturedBrands() {
  return (
    <section className="py-6 bg-white rounded-2xl px-4">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
          Featured Brands
        </h2>

        <Link
          href="/brands"
          className="text-xs font-semibold text-green-600 hover:text-green-700 sm:text-sm"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-5">
        {brands.map((brand) => (
          <Link
            key={brand.name}
            href={brand.href}
            className="flex h-24 items-center justify-center p-4 transition hover:border-green-500 hover:shadow-sm sm:h-28"
          >
            <div className="relative h-12 w-full">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="(max-width: 640px) 33vw, 16vw"
                className="object-contain"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}