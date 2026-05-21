"use client";

import { useState } from "react";
import { products, type ProductCategory } from "@/data/products";
import { ProductCard } from "./product-card";
import { StoreFilters } from "./store-filters";

export function StoreGrid() {
  const [category, setCategory] = useState<ProductCategory | "all">("all");

  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="space-y-8">
      <StoreFilters active={category} onChange={setCategory} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-zinc-500">
          No products found in this category.
        </p>
      )}
    </div>
  );
}
