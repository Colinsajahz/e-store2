
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "Images", href: "/images" },
  { name: "Products", href: "/products" },
  { name: "Contact", href: "/contact" },
];

const categories = [
  { name: "Cell Phones", href: "/cell-phones" },
  { name: "Laptops & Computers", href: "/computers" },
  { name: "Tablets", href: "/tablets" },
  { name: "Audio & Headphones", href: "/audio" },
  { name: "Cameras & Photography", href: "/cameras" },
  { name: "Gaming", href: "/gaming" },
  { name: "Smart Watches", href: "/smart-watches" },
  { name: "TV & Home Theatre", href: "/televisions" },
  { name: "Printers", href: "/printers" },
  { name: "Speakers", href: "/speakers" },
];

export default function MainNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  return (
    <nav className="relative left-0 right-0 top-0 z-0 border-t border-gray-100 bg-white/80 ">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5">

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex ">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="py-5 text-sm font-semibold text-gray-700 transition hover:text-green-600"
            >
              {item.name}
            </Link>
          ))}

          {/* Categories Dropdown */}
          <div
            className="absolute"
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
          >
            <button
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex items-center gap-1 py-5 text-sm font-semibold text-gray-700 hover:text-green-600"
              aria-expanded={categoryOpen}
            >
              Categories
              <ChevronDown size={16} />
            </button>

            {categoryOpen && (
              <div className="absolute left-0 top-full w-64 rounded-md border border-gray-100 bg-white py-2 shadow-xl">
                {categories.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    onClick={() => setCategoryOpen(false)}
                    className="block px-5 py-3 text-sm text-gray-600 transition hover:bg-green-50 hover:text-green-600"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 py-4 text-gray-700 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={28} />}
          {/* <span className="text-sm font-semibold">
            Menu
          </span> */}
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-blue
         px-5 py-4 lg:hidden">

          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block border-b border-gray-100 py-3 text-sm font-medium text-gray-700 hover:text-green-600"
            >
              {item.name}
            </Link>
          ))}

          <button
            onClick={() => setCategoryOpen(!categoryOpen)}
            className="flex w-full items-center justify-between py-3 text-sm font-semibold text-gray-700"
          >
            Categories
            <ChevronDown
              size={18}
              className={categoryOpen ? "rotate-180" : ""}
            />
          </button>

          {categoryOpen && (
            <div className="border-l-2 border-green-500 pl-4">
              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={() => {
                    setMobileOpen(false);
                    setCategoryOpen(false);
                  }}
                  className="block py-2 text-sm text-gray-500 hover:text-green-600"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
