"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(11, "A valid phone number is required"),
  address: z.string().min(10, "A detailed address is required"),
  deliveryNote: z.string().optional(),
});

export function CheckoutForm() {
  const { state, totalPrice, clearCart, itemCount } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      deliveryNote: "",
    },
  });

  useEffect(() => {
    if (itemCount === 0) {
      router.push('/');
    }
  }, [itemCount, router]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const whatsAppNumber = "923444850161";
    let message = `New Order from malotec.shop\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${values.name}\n`;
    message += `Phone: ${values.phone}\n`;
    message += `Address: ${values.address}\n\n`;
    message += `*Order Items:*\n`;
    
    state.items.forEach(item => {
      message += `- ${item.quantity}x ${item.product.name}\n`;
    });
    
    message += `\n*Total Amount:* Rs ${totalPrice.toLocaleString()}\n`;
    if (values.deliveryNote) {
      message += `*Delivery Note:* ${values.deliveryNote}\n`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;

    clearCart();

    toast({
        title: "Order Placed!",
        description: "You will be redirected to WhatsApp to confirm your order.",
    });

    window.location.href = whatsappUrl;
  }
  
  if (itemCount === 0) {
      return null;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Shipping Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 03001234567" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shipping Address</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Your full address, including house number, street, and area." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliveryNote"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Note (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Call before arriving" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" size="lg">Place Order via WhatsApp</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="md:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Your Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
                {state.items.map(({product, quantity}) => (
                    <li key={product.id} className="flex justify-between items-center text-sm">
                        <span>{quantity} x {product.name}</span>
                        <span className="font-medium">Rs {(product.price * quantity).toLocaleString()}</span>
                    </li>
                ))}
            </ul>
            <Separator/>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>Rs {totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-primary">Free</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>Rs {totalPrice.toLocaleString()}</span>
            </div>
          </CardContent>
           <CardFooter>
            <p className="text-xs text-muted-foreground">You will confirm the order on WhatsApp. Payment is cash on delivery.</p>
           </CardFooter>
        </Card>
      </div>
    </div>
  );
}
