import { notFound } from 'next/navigation';
import { products } from '@/lib/products';
import { ProductGallery } from '@/components/product-gallery';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { AddToWishlistButton } from '@/components/add-to-wishlist-button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export async function generateStaticParams() {
  return products.map(product => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id:string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 animate-in fade-in duration-500">
        <ProductGallery product={product} />
        <div className="flex flex-col">
          <div className="space-y-4">
             <span className="text-sm font-medium text-primary">{product.category.toUpperCase()}</span>
            <h1 className="text-3xl md:text-4xl font-headline font-bold">{product.name}</h1>
            <p className="text-3xl font-semibold text-primary">{formatPrice(product.price)}</p>
            <p className="text-muted-foreground text-lg">{product.description}</p>
          </div>
          
          <div className="mt-8 space-y-4">
            <AddToCartButton product={product} />
            <AddToWishlistButton product={product} />
          </div>

          <div className="mt-8">
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-headline text-lg">Product Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Premium materials</li>
                    <li>Expert craftsmanship</li>
                    <li>Designed for longevity</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="font-headline text-lg">Shipping & Returns</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">Free shipping on all orders over $100. Easy 30-day returns. We are committed to your satisfaction and offer a seamless return process.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
