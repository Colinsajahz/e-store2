import Link from "next/link";
import Image from "next/image";

type CategoryProduct = {
  name: string;
  image: string;
  href: string;
};

type CategoryPromotionCardProps = {
  title: string;
  description: string;
  bannerImage: string;
  bannerHref: string;
  accent: "orange" | "blue" | "green";
  products: CategoryProduct[];
};

const accentStyles = {
  orange: {
    text: "text-orange-600",
    background: "bg-orange-50",
    hover: "hover:text-orange-600",
  },
  blue: {
    text: "text-blue-600",
    background: "bg-blue-50",
    hover: "hover:text-blue-600",
  },
  green: {
    text: "text-green-600",
    background: "bg-green-50",
    hover: "hover:text-green-600",
  },
};

export default function CategoryPromotionCard({
  title,
  description,
  bannerImage,
  bannerHref,
  accent,
  products,
}: CategoryPromotionCardProps) {
  const styles = accentStyles[accent];

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>

        <Link
          href={bannerHref}
          className={`shrink-0 text-xs font-semibold ${styles.text}`}
        >
          View all →
        </Link>
      </div>

      <Link
        href={bannerHref}
        className={`relative block h-40 overflow-hidden ${styles.background}`}
      >
        <Image
          src={bannerImage}
          alt={`${title} promotional banner`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </Link>

      <div className="grid grid-cols-2 gap-3 p-3">
        {products.map((product) => (
          <Link
            href={product.href}
            key={product.name}
            className="group min-w-0 rounded-md border border-gray-100 p-2 transition hover:border-gray-300"
          >
            <div className="relative aspect-square overflow-hidden rounded-md bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 45vw, 15vw"
                className="object-contain p-2 transition duration-300 group-hover:scale-105"
              />
            </div>

            <p className={`mt-2 line-clamp-2 text-xs font-semibold text-gray-700 ${styles.hover}`}>
              {product.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}