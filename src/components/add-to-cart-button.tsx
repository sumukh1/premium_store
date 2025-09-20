'use client';

import { useCart } from '@/contexts/cart-context';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { BaggageClaim } from 'lucide-react';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Button size="lg" className="w-full font-bold" onClick={() => addToCart(product)}>
      <BaggageClaim className="mr-2 h-5 w-5" />
      Add to Bag
    </Button>
  );
}
