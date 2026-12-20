import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type CategoryGridItemProps = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export default function CategoryGridItem({
  name,
  href,
  icon: Icon,
}: CategoryGridItemProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center justify-center gap-3 rounded-lg border border-gray-100 bg-white px-3 py-5 text-center transition hover:border-green-500 hover:shadow-sm"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition group-hover:bg-green-50 group-hover:text-green-600">
        <Icon size={25} strokeWidth={1.7} />
      </span>

      <span className="text-sm font-semibold text-gray-700 transition group-hover:text-green-600">
        {name}
      </span>
    </Link>
  );
}