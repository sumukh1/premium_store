'use client';

import { useWishlist } from '@/contexts/wishlist-context';
import { ProductCard } from '@/components/product-card';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="container py-12 md:py-24 text-center">
        <Heart className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 text-3xl font-headline font-bold">Your Wishlist is Empty</h1>
        <p className="mt-4 text-muted-foreground">Explore our collections and find something you love.</p>
        <Link href="/" className="mt-8 inline-block">
          <Button size="lg">Discover Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">My Wishlist</h1>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {wishlist.map((product) => (
             <ProductCard key={product.id} product={product} />
          ))}
        </div>
    </div>
  );
}
