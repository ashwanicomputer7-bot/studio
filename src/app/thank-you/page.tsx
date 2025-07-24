import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
    return (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-24 h-24 text-green-500 mb-6" />
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Thank You For Your Order!</h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Your order has been placed successfully. A confirmation email has been sent to you. We appreciate your business!
            </p>
            <Button asChild className="mt-8" size="lg">
                <Link href="/">Continue Shopping</Link>
            </Button>
        </div>
    );
}
