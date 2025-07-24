"use client";

import { useOrders } from "@/context/order-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";

export default function AdminOrdersPage() {
  const { orders } = useOrders();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Orders</h1>
        <p className="text-muted-foreground">View and manage customer orders.</p>
      </div>
      
      {orders.length === 0 ? (
        <Card>
            <CardContent className="p-16 text-center">
                <p className="text-muted-foreground">There are no orders yet.</p>
            </CardContent>
        </Card>
      ) : (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {orders.sort((a,b) => b.date.getTime() - a.date.getTime()).map((order) => (
            <AccordionItem value={order.id} key={order.id} className="border rounded-lg bg-card">
              <AccordionTrigger className="p-6 hover:no-underline">
                <div className="flex justify-between w-full pr-4">
                    <div>
                        <p className="font-bold text-lg">Order #{order.id.slice(-6)}</p>
                        <p className="text-sm text-muted-foreground">{order.customer.name}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{order.date.toLocaleDateString()}</p>
                    </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2">Shipping Details</h4>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p><strong>Name:</strong> {order.customer.name}</p>
                            <p><strong>Email:</strong> {order.customer.email}</p>
                            <p><strong>Address:</strong> {order.customer.address}, {order.customer.city}, {order.customer.zip}</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Items</h4>
                        <ul className="space-y-2">
                        {order.items.map(item => (
                            <li key={item.id} className="flex items-center gap-4 text-sm">
                                <Image src={item.image} alt={item.name} width={40} height={40} className="rounded-md" />
                                <span className="flex-1">{item.name}</span>
                                <span>x{item.quantity}</span>
                                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
