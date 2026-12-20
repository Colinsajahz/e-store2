import {
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Camera,
  Watch,
  Gamepad2,
  Monitor,
  Printer,
  Speaker,
  Keyboard,
  Cable,
  HardDrive,
  Mouse,
  BatteryCharging,
  Wifi,
} from "lucide-react";

import CategoryGridItem from "./CategoryGridItem";

const categories = [
  {
    name: "Smartphones",
    href: "/shop/smartphones",
    icon: Smartphone,
  },
  {
    name: "Laptops",
    href: "/shop/laptops",
    icon: Laptop,
  },
  {
    name: "Tablets",
    href: "/shop/tablets",
    icon: Tablet,
  },
  {
    name: "Headphones",
    href: "/shop/headphones",
    icon: Headphones,
  },
  {
    name: "Cameras",
    href: "/shop/cameras",
    icon: Camera,
  },
  {
    name: "Smartwatches",
    href: "/shop/smartwatches",
    icon: Watch,
  },
  {
    name: "Gaming",
    href: "/shop/gaming",
    icon: Gamepad2,
  },
  {
    name: "Monitors",
    href: "/shop/monitors",
    icon: Monitor,
  },
  {
    name: "Printers",
    href: "/shop/printers",
    icon: Printer,
  },
  {
    name: "Speakers",
    href: "/shop/speakers",
    icon: Speaker,
  },
  {
    name: "Keyboards",
    href: "/shop/keyboards",
    icon: Keyboard,
  },
  {
    name: "Accessories",
    href: "/shop/accessories",
    icon: Cable,
  },
  {
    name: "Storage",
    href: "/shop/storage",
    icon: HardDrive,
  },
  {
    name: "Computer Mice",
    href: "/shop/computer-mice",
    icon: Mouse,
  },
  {
    name: "Power Banks",
    href: "/shop/power-banks",
    icon: BatteryCharging,
  },
  {
    name: "Networking",
    href: "/shop/networking",
    icon: Wifi,
  },
];

export default function CategoryGrid() {
  return (
    <section className="mt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-green-600">
            Find what you need
          </p>

          <h2 className="mt-1 text-2xl font-bold text-gray-900">
            Browse All Categories
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Explore our range of electronics and technology products.
          </p>
        </div>

        <a
          href="/shop/categories"
          className="text-sm font-semibold text-green-600 transition hover:text-green-700"
        >
          View all categories →
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => (
          <CategoryGridItem
            key={category.name}
            name={category.name}
            href={category.href}
            icon={category.icon}
          />
        ))}
      </div>
    </section>
  );
}