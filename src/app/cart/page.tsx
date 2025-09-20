'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (itemCount === 0) {
    return (
      <div className="container py-12 md:py-24 text-center">
        <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 text-3xl font-headline font-bold">Your Bag is Empty</h1>
        <p className="mt-4 text-muted-foreground">Looks like you haven't added anything to your bag yet.</p>
        <Link href="/" className="mt-8 inline-block">
          <Button size="lg">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Your Bag</h1>
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.product.id} className="flex items-start gap-6 p-4 rounded-lg bg-card">
              <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                <Image
                  src={item.product.images[0].url}
                  alt={item.product.name}
                  width={100}
                  height={133}
                  className="rounded-md object-cover"
                />
              </Link>
              <div className="flex-grow">
                <Link href={`/products/${item.product.id}`} className="hover:text-primary">
                  <h2 className="font-headline font-semibold text-lg">{item.product.name}</h2>
                </Link>
                <p className="text-muted-foreground text-sm">{item.product.category}</p>
                <p className="text-lg font-semibold text-primary mt-2">{formatPrice(item.product.price)}</p>
              </div>
              <div className="flex flex-col items-end gap-4">
                <div className="flex items-center gap-2">
                   <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
                    className="w-20 h-9 text-center"
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                    <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                    <span className="sr-only">Remove item</span>
                  </Button>
                </div>
                <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-1">
          <div className="p-6 rounded-lg bg-card sticky top-24">
            <h2 className="text-2xl font-headline font-bold mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <Separator className="my-2"/>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>
            <Link href="/checkout" className="w-full">
              <Button size="lg" className="w-full mt-6 font-bold">Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
