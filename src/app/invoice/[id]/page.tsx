'use client';

import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Logo } from '@/components/icons/logo';
import { Printer } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Mock data - in a real app, this would be fetched from a server
const mockOrder = {
  items: [
    {
      product: { id: '1', name: 'Stellaris Leather Boots', price: 350 },
      quantity: 1,
    },
    {
      product: { id: '7', name: 'Apex Runner Sneakers', price: 220 },
      quantity: 1,
    },
  ],
  customer: {
    name: 'Test User',
    address: '123 Main St',
    city: 'Anytown, USA 12345',
  },
  date: new Date(),
  subtotal: 570,
  shipping: 0,
  tax: 45.60,
  total: 615.60,
};

export default function InvoicePage({ params }: { params: { id: string } }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!params.id) {
    notFound();
  }
  
  const formatPrice = (price: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
  
  const handlePrint = () => {
    if (isClient) window.print();
  };

  return (
    <div className="container py-12 md:py-16 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-headline font-bold">Invoice</h1>
              <p className="text-muted-foreground">Order ID: {params.id}</p>
            </div>
            <div className="flex items-center gap-2 print:hidden">
                <Button onClick={handlePrint} variant="outline" size="icon"><Printer className="h-4 w-4" /><span className="sr-only">Print</span></Button>
                <Link href="/"><Button>Back to Shop</Button></Link>
            </div>
        </div>
      
        <Card className="p-2 sm:p-6 md:p-8">
          <CardHeader className="flex flex-col md:flex-row justify-between items-start p-0 mb-8">
            <div className="mb-6 md:mb-0">
              <Logo className="h-8 w-auto text-primary mb-4" />
              <p className="text-muted-foreground text-sm">
                Apex Atelier<br />
                123 Luxury Lane<br />
                Metropolis, USA 54321
              </p>
            </div>
            <div className="text-left md:text-right">
              <h2 className="font-bold text-lg">Billed To</h2>
              <p className="text-muted-foreground text-sm">
                {mockOrder.customer.name}<br />
                {mockOrder.customer.address}<br />
                {mockOrder.customer.city}
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                <strong>Date:</strong> {isClient && mockOrder.date.toLocaleDateString()}
              </p>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60%]">Description</TableHead>
                  <TableHead className="text-center">Quantity</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockOrder.items.map(item => (
                  <TableRow key={item.product.id}>
                    <TableCell className="font-medium">{item.product.name}</TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">{formatPrice(item.product.price)}</TableCell>
                    <TableCell className="text-right">{formatPrice(item.product.price * item.quantity)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <Separator className="my-8" />

            <div className="w-full md:w-2/5 ml-auto space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(mockOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{formatPrice(mockOrder.shipping)}</span>
              </div>
               <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span>{formatPrice(mockOrder.tax)}</span>
              </div>
              <Separator className="my-2 !mt-4" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(mockOrder.total)}</span>
              </div>
            </div>

          </CardContent>
        </Card>
        <p className="text-center text-muted-foreground text-sm mt-8">Thank you for your business!</p>
      </div>
      
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .container, .container * {
            visibility: visible;
          }
          .container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
           .print\:hidden {
              display: none;
           }
        }
      `}</style>
    </div>
  );
}
