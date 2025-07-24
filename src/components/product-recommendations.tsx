"use client";

import { useEffect, useState } from "react";
import { useHistory } from "@/context/history-context";
import { useCart } from "@/context/cart-context";
import { useProducts } from "@/context/product-context";
import { getProductRecommendations } from "@/ai/flows/product-recommendations";
import type { Product } from "@/lib/types";
import ProductCard from "./product-card";
import { Loader2 } from "lucide-react";

export default function ProductRecommendations({ currentProductId }: { currentProductId: string }) {
  const { browsingHistory } = useHistory();
  const { cartItems } = useCart();
  const { products: allProducts } = useProducts();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        const cartProductIds = cartItems.map((item) => item.id);
        const result = await getProductRecommendations({
          browsingHistory,
          shoppingCart: cartProductIds,
        });
        
        const recommendedProducts = result.recommendedProductIds
          .map(id => allProducts.find(p => p.id === id))
          .filter((p): p is Product => p !== undefined && p.id !== currentProductId)
          .slice(0, 4); // Limit to 4 recommendations

        setRecommendations(recommendedProducts);
      } catch (error) {
        console.error("Failed to fetch product recommendations:", error);
        // Fallback to simple category-based recommendations
        const currentProduct = allProducts.find(p => p.id === currentProductId);
        if (currentProduct) {
            const categoryRecommendations = allProducts.filter(p => p.category === currentProduct.category && p.id !== currentProductId).slice(0, 4);
            setRecommendations(categoryRecommendations);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [browsingHistory, cartItems, allProducts, currentProductId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Finding recommendations for you...</p>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <h2 className="font-headline text-2xl md:text-3xl font-bold mb-6 text-center">
        You Might Also Like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
