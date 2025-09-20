'use client';

import { useWishlist } from '@/contexts/wishlist-context';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export function AddToWishlistButton({ product }: { product: Product }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isAdded = isInWishlist(product.id);

  const handleClick = () => {
    if (isAdded) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Button size="lg" variant="secondary" className="w-full font-bold" onClick={handleClick}>
      <Heart className={`mr-2 h-5 w-5 ${isAdded ? 'fill-current text-accent' : ''}`} />
      {isAdded ? 'Remove from Wishlist' : 'Add to Wishlist'}
    </Button>
  );
}
