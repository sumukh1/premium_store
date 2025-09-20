import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 flex flex-col items-center p-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-foreground">
            The Apex of Style
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
            Discover a curated collection of premium accessories that define modern luxury.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="#products">
              <Button size="lg" className="font-bold">Shop Now</Button>
            </Link>
            <Link href="/account/register">
              <Button size="lg" variant="secondary" className="font-bold">Join the Atelier</Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="products" className="container py-12 md:py-24">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Collection</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Handpicked for the discerning individual. Explore our latest arrivals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product, index) => (
            <div key={product.id} className="animate-in fade-in slide-in-from-bottom-5" style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}>
               <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
