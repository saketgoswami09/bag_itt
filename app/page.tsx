"use client";

import { useEffect, useState } from "react";
import Hero from "../components/hero/Hero";
import ProductGrid from "../components/products/ProductGrid";
import { useBagStore } from "../store/bag-store";
import StoreFooter from "../components/layout/StoreFooter";

export default function Home() {
  const [category, setCategory] = useState("All");
  const bagCount = useBagStore((state) => state.getItemCount());

  useEffect(() => {
    void useBagStore.persist.rehydrate();
  }, []);

  return (
    <main className="landing">
      <Hero bagCount={bagCount} onCategory={setCategory} />
      <ProductGrid category={category} setCategory={setCategory} />
      <StoreFooter />
    </main>
  );
}
