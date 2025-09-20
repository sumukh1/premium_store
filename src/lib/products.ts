import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) return { id: '', url: 'https://picsum.photos/seed/1/600/800', hint: 'placeholder' };
  return { id: image.id, url: image.imageUrl, hint: image.imageHint };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Stellaris Leather Boots',
    category: 'Shoes',
    price: 350,
    description: 'Crafted from the finest Italian leather, these boots feature a sleek silhouette and a durable sole. Perfect for any occasion.',
    images: [
      getImage('shoe-1-1'),
      getImage('shoe-1-2'),
      getImage('shoe-1-3'),
    ],
  },
  {
    id: '2',
    name: 'Orion Crossbody Bag',
    category: 'Bags',
    price: 480,
    description: 'A versatile and stylish crossbody bag, made with premium vegan leather and finished with gold-tone hardware. Its compact design is surprisingly spacious.',
    images: [
      getImage('bag-1-1'),
      getImage('bag-1-2'),
      getImage('bag-1-3'),
    ],
  },
  {
    id: '3',
    name: 'Chronos Automatic Watch',
    category: 'Watches',
    price: 1250,
    description: 'A masterpiece of Swiss engineering, the Chronos features a self-winding automatic movement and a sapphire crystal face, housed in a polished stainless steel case.',
    images: [
      getImage('watch-1-1'),
      getImage('watch-1-2'),
      getImage('watch-1-3'),
    ],
  },
  {
    id: '4',
    name: 'Aura Minimalist Wallet',
    category: 'Wallets',
    price: 120,
    description: 'Slim, elegant, and practical. The Aura wallet is designed to hold your essentials without the bulk, made from soft, durable calfskin.',
    images: [
      getImage('wallet-1-1'),
      getImage('wallet-1-2'),
      getImage('wallet-1-3'),
    ],
  },
  {
    id: '5',
    name: 'Nova Suede Loafers',
    category: 'Shoes',
    price: 280,
    description: 'Experience unparalleled comfort and style with the Nova loafers. Made from soft suede with a flexible rubber sole for all-day wear.',
    images: [
      getImage('shoe-2-1'),
      getImage('shoe-2-2'),
      getImage('shoe-2-3'),
    ],
  },
  {
    id: '6',
    name: 'Eclipse Leather Tote',
    category: 'Bags',
    price: 650,
    description: 'The Eclipse tote is the perfect companion for work or weekend. Its spacious interior and classic design make it a timeless addition to any wardrobe.',
    images: [
      getImage('bag-2-1'),
      getImage('bag-2-2'),
      getImage('bag-2-3'),
    ],
  },
   {
    id: '7',
    name: 'Apex Runner Sneakers',
    category: 'Shoes',
    price: 220,
    description: 'A fusion of high-fashion and athletic performance. The Apex Runners feature a breathable mesh upper and a cushioned sole for maximum comfort.',
    images: [
      getImage('shoe-3-1'),
      getImage('shoe-3-2'),
      getImage('shoe-3-3'),
    ],
  },
  {
    id: '8',
    name: 'Titanium Chronograph',
    category: 'Watches',
    price: 980,
    description: 'Lightweight yet incredibly strong, this chronograph watch is crafted from aerospace-grade titanium. Features include a tachymeter and luminescent hands.',
    images: [
      getImage('watch-2-1'),
      getImage('watch-2-2'),
      getImage('watch-2-3'),
    ],
  },
];
