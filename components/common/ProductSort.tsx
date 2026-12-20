"use client";

interface ProductSortProps {
  onSortChange: (sort: string) => void;
}

const ProductSort = ({ onSortChange }: ProductSortProps) => {
  return (
    <div className="flex items-center gap-3">

      <label htmlFor="product-sort" className="text-sm text-gray-600">
        Sort by:
      </label>

      <select
        id="product-sort"
        onChange={(e) => onSortChange(e.target.value)}
        className="border rounded-lg px-4 py-2 outline-none"
        defaultValue="default"
      >
        <option value="default">Default</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="name">Name</option>
      </select>

    </div>
  );
};

export default ProductSort;