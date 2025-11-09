"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getImage } from "@/lib/mock-data";

export function CartView() {
  const { state, updateQuantity, removeItem, itemCount, totalPrice } = useCart();

  if (itemCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild className="mt-6">
          <Link href="/">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Cart ({itemCount} items)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flow-root">
              <ul role="list" className="-my-6 divide-y divide-border">
                {state.items.map(({ product, quantity }) => {
                  const imageData = getImage(product.imageId);
                  return (
                    <li key={product.id} className="flex py-6">
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-border">
                        {imageData && <Image
                          src={imageData.imageUrl}
                          alt={product.name}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover object-center"
                          data-ai-hint={imageData.imageHint}
                        />}
                      </div>

                      <div className="ml-4 flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium text-foreground">
                            <h3>
                              <Link href={`/product/${product.slug}`}>{product.name}</Link>
                            </h3>
                            <p className="ml-4">Rs {(product.price * quantity).toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm">
                          <div className="flex items-center border border-border rounded-md">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity - 1)}>
                                <Minus className="h-4 w-4"/>
                            </Button>
                            <span className="w-8 text-center">{quantity}</span>
                             <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity + 1)}>
                                <Plus className="h-4 w-4"/>
                            </Button>
                          </div>
                          <div className="flex">
                            <Button variant="ghost" type="button" onClick={() => removeItem(product.id)}>
                              <Trash2 className="h-4 w-4 mr-1" /> Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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
            <Button asChild className="w-full" size="lg">
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
