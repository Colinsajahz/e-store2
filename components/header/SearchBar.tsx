"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/search?q=${encodeURIComponent(search)}`;
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex h-11 w-full overflow-hidden rounded-md border border-gray-200 bg-white"
    >
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search for products, brands and categories..."
        className="min-w-0 flex-1 px-4 text-sm outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        aria-label="Search products"
        className="flex w-12 shrink-0 items-center justify-center bg-green-600 text-white transition hover:bg-green-700"
      >
        <Search size={19} />
      </button>
    </form>
  );
}