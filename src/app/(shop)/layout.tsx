
import { AppProviders } from "@/components/providers";
import Header from "@/components/header";

export default function ShopLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <AppProviders>
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
            </div>
        </AppProviders>
    );
  }
