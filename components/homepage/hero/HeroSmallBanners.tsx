import Image from "next/image";
import Link from "next/link";

const banners = [
  {
    image: "/images/hero-small-1.jpg",
    title: "Smart Devices",
    description: "Explore everyday technology",
    href: "/smart-devices"
  },
  {
    image: "/images/hero-small-2.jpg",
    title: "Tech Accessories",
    description: "Find the perfect accessories",
    href: "/accessories",
  },
];

export default function HeroSmallBanners() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {banners.map((banner) => (
        <Link
          key={banner.title}
          href={banner.href}
          className="group relative flex min-h-[130px] overflow-hidden rounded-md bg-gray-900 sm:min-h-[160px]"
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            sizes="(max-width: 640px) 50vw, 30vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

          <div className="relative z-10 flex flex-col justify-end p-3 text-white sm:p-5">
            <h3 className="text-sm font-bold sm:text-base">
              {banner.title}
            </h3>

            <p className="mt-1 text-[10px] text-gray-200 sm:text-xs">
              {banner.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}