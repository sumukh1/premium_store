'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

export function ProductGallery({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="grid gap-4">
      <Card className="overflow-hidden border-0">
        <CardContent className="p-0">
          <div className="aspect-[3/4] relative">
            {product.images.map((image, index) => (
              <Image
                key={image.id}
                src={image.url}
                alt={`${product.name} - view ${index + 1}`}
                fill
                className={cn(
                  'object-cover transition-opacity duration-500',
                  selectedImage === index ? 'opacity-100' : 'opacity-0'
                )}
                data-ai-hint={image.hint}
                priority={index === 0}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-4 gap-4">
        {product.images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setSelectedImage(index)}
            className={cn(
              'overflow-hidden rounded-lg aspect-square relative border-2 transition-colors',
              selectedImage === index ? 'border-primary' : 'border-transparent hover:border-primary/50'
            )}
          >
            <Image
              src={image.url}
              alt={`thumbnail ${index + 1}`}
              fill
              className="object-cover"
              data-ai-hint={image.hint}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
