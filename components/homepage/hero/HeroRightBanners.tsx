import Image from "next/image";
import Link from "next/link";

const banners = [
  {
    image: "/images/hero-right-1.jpg",
    title: "Powerful Laptops",
    description: "Performance for every task",
    href: "/laptops",
  },
  {
    image: "/images/hero-right-2.jpg",
    title: "Next-Level Gaming",
    description: "Take your gaming further",
    href: "/gaming",
  },
];

export default function HeroRightBanners() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
      {banners.map((banner) => (
        <Link
          key={banner.title}
          href={banner.href}
          className="group relative min-h-[145px] overflow-hidden rounded-md bg-gray-900 lg:min-h-0 lg:flex-1"
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 z-10 p-4 text-white">
            <h3 className="text-sm font-bold sm:text-base">
              {banner.title}
            </h3>

            <p className="mt-1 text-xs text-gray-200">
              {banner.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}