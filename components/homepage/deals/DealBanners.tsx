import Image from "next/image";
import Link from "next/link";

const banners = [
  {
    title: "Upgrade Your Setup",
    description: "Discover powerful computing devices.",
    image: "/images/deals/deal-laptops.jpg",
    href: "/laptops",
    label: "Explore Laptops",
  },
  {
    title: "Audio That Moves You",
    description: "Find your perfect listening experience.",
    image: "/images/deals/deal-audio.jpg",
    href: "/audio",
    label: "Shop Audio",
  },
];

export default function DealBanners() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {banners.map((banner) => (
        <Link
          href={banner.href}
          key={banner.title}
          className="group relative flex min-h-[190px] overflow-hidden rounded-md bg-gray-900"
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/10" />

          <div className="relative z-10 flex max-w-[80%] flex-col items-start justify-center p-5 text-white">
            <h3 className="text-lg font-bold">
              {banner.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-200">
              {banner.description}
            </p>

            <span className="mt-4 rounded bg-white px-4 py-2 text-xs font-bold text-gray-900 transition group-hover:bg-green-500 group-hover:text-white">
              {banner.label}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}