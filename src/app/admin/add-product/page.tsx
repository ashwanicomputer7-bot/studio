"use client";

import ProductForm from "@/components/admin/product-form";
import { useProducts } from "@/context/product-context";
import type { Product } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const { addProduct } = useProducts();
  const router = useRouter();

  const handleAddProduct = (data: Omit<Product, 'id'>) => {
    addProduct(data);
    router.push("/admin");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">Add New Product</h1>
      <ProductForm onSubmit={handleAddProduct} />
    </div>
  );
}
