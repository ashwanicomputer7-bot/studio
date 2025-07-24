"use client";

import ProductForm from "@/components/admin/product-form";
import { useProducts } from "@/context/product-context";
import type { Product } from "@/lib/types";
import { useRouter, notFound } from "next/navigation";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const { getProductById, updateProduct } = useProducts();
  const router = useRouter();
  const { id } = params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const handleUpdateProduct = (data: Omit<Product, 'id'>) => {
    updateProduct({ ...data, id: id });
    router.push("/admin");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">Edit Product</h1>
      <ProductForm product={product} onSubmit={handleUpdateProduct} />
    </div>
  );
}
