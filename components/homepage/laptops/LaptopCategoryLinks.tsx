import {
  Laptop,
  Monitor,
  Keyboard,
  Mouse,
  Printer,
} from "lucide-react";

const categories = [
  {
    name: "Laptops",
    href: "/shop/laptops",
    icon: Laptop,
  },
  {
    name: "Desktop PCs",
    href: "/shop/desktop-computers",
    icon: Monitor,
  },
  {
    name: "Keyboards",
    href: "/shop/keyboards",
    icon: Keyboard,
  },
  {
    name: "Mice",
    href: "/shop/computer-mice",
    icon: Mouse,
  },
  {
    name: "Printers",
    href: "/shop/printers",
    icon: Printer,
  },
];

export default function LaptopCategoryLinks() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <a
            key={category.name}
            href={category.href}
            className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition hover:border-blue-500 hover:shadow-sm"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition group-hover:bg-blue-50 group-hover:text-blue-600">
              <Icon size={22} strokeWidth={1.8} />
            </span>

            <span className="text-sm font-semibold text-gray-800 transition group-hover:text-blue-600">
              {category.name}
            </span>
          </a>
        );
      })}
    </div>
  );
}