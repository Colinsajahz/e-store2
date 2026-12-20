import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface BrandPromotion {
  id: number;
  brand: string;
  title: string;
  description: string;
  image: string;
  href: string;
  buttonText: string;
}

interface BrandPromotionCardProps {
  promotion: BrandPromotion;
}

export default function BrandPromotionCard({
  promotion,
}: BrandPromotionCardProps) {
  return (
    <Link
      href={promotion.href}
      className="group relative flex min-h-[230px] overflow-hidden rounded-md bg-gray-900 sm:min-h-[260px]"
    >
      <Image
        src={promotion.image}
        alt={promotion.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      <div className="relative z-10 flex w-full flex-col items-start justify-end p-5 text-white">
        <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-green-300">
          {promotion.brand}
        </span>

        <h3 className="max-w-[220px] text-xl font-bold leading-tight">
          {promotion.title}
        </h3>

        <p className="mt-2 max-w-[220px] text-xs leading-5 text-gray-200">
          {promotion.description}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold transition group-hover:text-green-300">
          {promotion.buttonText}
          <ArrowRight
            size={15}
            className="transition group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}