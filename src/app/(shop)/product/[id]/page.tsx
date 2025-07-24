"use client";

import { useProducts } from "@/context/product-context";
import { useCart } from "@/context/cart-context";
import { useHistory } from "@/context/history-context";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { useEffect } from "react";
import ProductRecommendations from "@/components/product-recommendations";
import { toast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

export default function ProductPage({ params }: { params: { id: string } }) {
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { addToHistory } = useHistory();

  const product = getProductById(params.id);

  useEffect(() => {
    if (product) {
      addToHistory(product.id);
    }
  }, [product, addToHistory]);

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
    });
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="rounded-lg overflow-hidden border bg-card text-card-foreground shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            width={800}
            height={600}
            data-ai-hint={product.dataAiHint}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold">{product.name}</h1>
          <p className="text-sm text-muted-foreground mt-2 bg-secondary inline-block px-2 py-1 rounded-full w-fit">{product.category}</p>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
          </div>
          <div className="mt-6">
            <Button size="lg" className="w-full md:w-auto" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
            </Button>
          </div>
        </div>
      </div>
      <ProductRecommendations currentProductId={product.id} />
    </div>
  );
}
