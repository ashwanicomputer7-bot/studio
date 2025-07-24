import ProductGrid from "@/components/product-grid";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary">
          Welcome to ShopWave
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover a new wave of shopping. Quality products, unbeatable prices.
        </p>
      </header>
      <Suspense fallback={<div>Loading products...</div>}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
