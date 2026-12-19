"use client";

import { useEffect } from "react";
import Hero from "../components/hero/Hero";
import GradualBlur from "../components/ui/GradualBlur";
import ProductGrid from "../components/products/ProductGrid";
import { useBagStore } from "../store/bag-store";
import StoreFooter from "../components/layout/StoreFooter";

export default function Home() {
  const bagCount = useBagStore((state) => state.getItemCount());

  useEffect(() => {
    void useBagStore.persist.rehydrate();
  }, []);

  return (
    <main className="landing">
      <Hero bagCount={bagCount} />
      <ProductGrid />
      <StoreFooter />
      <GradualBlur position="bottom" strength={2.4} height="11rem" divCount={6} fixed />
    </main>
  );
}
