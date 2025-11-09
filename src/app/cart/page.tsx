import { BackButton } from "@/components/back-button";
import { CartView } from "@/components/cart-view";

export default function CartPage() {
  return (
    <div className="container mx-auto max-w-6xl py-8 md:py-12">
      <BackButton />
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-8 font-headline">
        Shopping Cart
      </h1>
      <CartView />
    </div>
  );
}
