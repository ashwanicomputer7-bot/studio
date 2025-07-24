
import { AppProviders } from "@/components/providers";
import Header from "@/components/header";
import { ProductProvider } from "@/context/product-context";

export default function ShopLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <AppProviders>
          <ProductProvider>
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
            </div>
          </ProductProvider>
        </AppProviders>
    );
  }
