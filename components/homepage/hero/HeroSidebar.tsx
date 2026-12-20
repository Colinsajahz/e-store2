
import Link from "next/link";
import {
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Camera,
  Gamepad2,
  Watch,
  Tv,
  Printer,
  Speaker,
  EvChargerIcon,
  Usb,
  MonitorCogIcon,
  Table2Icon,
} from "lucide-react";

const categories = [
  { id: 1, name: "CellPhones", slug: "cellphones", icon: Smartphone },
  { id: 2, name: "Laptops & Computers", slug: "laptops" , icon: Laptop },
  { id: 3, name: "Tablets", slug: "tablets", icon: Tablet },
  { id: 4, name: "Audio & Sounds", slug: "audio", icon: Headphones },
  { id: 5, name: "Cameras & Photography", icon: Camera },
  { id: 6, name: "Gaming", slug: "gaming", icon: Gamepad2 },
  { id: 7, name: "Smart Watches", slug: "smart", icon: Watch },
  { id: 8, name: "TV & Home Theatre", slug: "electronics", icon: Tv },
  { id: 9, name: "accessorie", slug: "accessories", icon: Usb },
  { id: 10, name: "Office Equipments", slug: "Office", icon: Table2Icon },
];

export default function HeroSidebar() {
  return (
    <aside className="hidden overflow-hidden rounded-md border border-gray-200 bg-white lg:block">

      <h2 className="border-b border-gray-200 px-4 py-4 text-sm font-bold text-gray-900">
        SHOP BY CATEGORY
      </h2>

      <div className="py-1">
        {categories.map(({ id, name, slug, icon: Icon }) => (
          <Link
            key={id}
            href={`/products/categories/${id}=${slug}`}
            className="flex items-center gap-3 px-4 py-3 text-[13px] text-gray-600 transition hover:bg-green-50 hover:text-green-700"
          >
            <Icon size={17} strokeWidth={1.7} />
            <span>{name}</span>
          </Link>
        ))}
      </div>

    </aside>
  );
}
