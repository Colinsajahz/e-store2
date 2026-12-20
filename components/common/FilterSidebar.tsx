"use client";

import { useState } from "react";

interface FilterSidebarProps {
  onCategoryChange: (category: string) => void;
  onPriceChange: (price: number) => void;
}

const FilterSidebar = ({
  onCategoryChange,
  onPriceChange,
}: FilterSidebarProps) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [price, setPrice] = useState(500);

  const categories = [
    "All",
    "Clothing",
    "Shoes",
    "Bags",
    "Accessories",
  ];

  const handleCategory = (category: string) => {
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  const handlePrice = (value: number) => {
    setPrice(value);
    onPriceChange(value);
  };

  return (
    <aside className="w-full md:w-64 bg-white border rounded-lg p-5 h-fit">

      <h2 className="text-xl font-bold mb-6">
        Filters
      </h2>

      {/* Categories */}
      <div className="mb-8">

        <h3 className="font-semibold mb-4">
          Categories
        </h3>

        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category}
                onChange={() => handleCategory(category)}
              />

              <span className="text-gray-600">
                {category}
              </span>
            </label>
          ))}
        </div>

      </div>

      {/* Price */}
      <div>

        <h3 className="font-semibold mb-4">
          Maximum Price
        </h3>

        <input
          type="range"
          min="10"
          max="500"
          value={price}
          onChange={(e) => handlePrice(Number(e.target.value))}
          className="w-full accent-black"
        />

        <div className="flex justify-between mt-3 text-sm">
          <span>$10</span>
          <span className="font-semibold">
            ${price}
          </span>
        </div>

      </div>

    </aside>
  );
};

export default FilterSidebar;