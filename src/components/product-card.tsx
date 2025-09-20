import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export function ProductCard({ product }: { product: Product }) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  
  return (
    <Card className="w-full max-w-sm overflow-hidden border-0 bg-transparent shadow-none group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
      <CardContent className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <div className="overflow-hidden aspect-[3/4] relative">
            <Image
              src={product.images[0].url}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={product.images[0].hint}
            />
            <Button size="icon" variant="secondary" className="absolute top-3 right-3 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Heart className="h-4 w-4" />
              <span className="sr-only">Add to Wishlist</span>
            </Button>
          </div>
        </Link>
        <div className="p-4 bg-card">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-grow">
              <h3 className="font-headline text-lg font-semibold leading-tight">
                 <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
            </div>
            <p className="font-semibold text-primary">{formatPrice(product.price)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
