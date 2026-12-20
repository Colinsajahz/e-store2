"use client";

import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (value: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(search);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center border rounded-lg px-4 py-2"
    >
      <Search size={20} className="text-gray-400" />

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="outline-none px-3 w-full"
      />

      <button type="submit" className="bg-black text-white px-4 py-2 rounded">
        Search
      </button>
    </form>
  );
};

export default SearchBar;