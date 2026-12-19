import Hero from "../components/hero/Hero";
import GradualBlur from "../components/ui/GradualBlur";
import ProductGrid from "../components/products/ProductGrid";

export default function Home() {
  return (
    <main className="landing">
      <Hero />
      <ProductGrid />
      <GradualBlur position="bottom" strength={2.4} height="11rem" divCount={6} fixed />
    </main>
  );
}
