"use client";

import { useState } from "react";

const tabs = ["Best Sellers", "New In", "Popular"] as const;

export type ProductTab = (typeof tabs)[number];

interface ProductTabsProps {
  activeTab: ProductTab;
  onTabChange: (tab: ProductTab) => void;
}

export default function ProductTabs({
  activeTab,
  onTabChange,
}: ProductTabsProps) {
  return (
    <div className="flex items-center gap-5 overflow-x-auto border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={`relative shrink-0 pb-3 text-sm font-semibold transition ${
            activeTab === tab
              ? "text-green-600"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          {tab}

          {activeTab === tab && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-green-600" />
          )}
        </button>
      ))}
    </div>
  );
}