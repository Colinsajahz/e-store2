import {
  Smartphone,
  Tablet,
  Headphones,
  Watch,
  Cable,
} from "lucide-react";

const categories = [
  {
    name: "Smartphones",
    href: "/shop/smartphones",
    icon: Smartphone,
  },
  {
    name: "Tablets",
    href: "/shop/tablets",
    icon: Tablet,
  },
  {
    name: "Accessories",
    href: "/shop/mobile-accessories",
    icon: Cable,
  },
  {
    name: "Headphones",
    href: "/shop/headphones",
    icon: Headphones,
  },
  {
    name: "Smartwatches",
    href: "/shop/smartwatches",
    icon: Watch,
  },
];

export default function CellphoneCategoryLinks() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 space-y-6">
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <a
            key={category.name}
            href={category.href}
            className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition hover:border-green-500 hover:shadow-sm"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition group-hover:bg-green-50 group-hover:text-green-600">
              <Icon size={22} strokeWidth={1.8} />
            </span>

            <span className="text-sm font-semibold text-gray-800 transition group-hover:text-green-600">
              {category.name}
            </span>
          </a>
        );
      })}
    </div>
  );
}