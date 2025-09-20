export type Product = {
  id: string;
  name: string;
  category: 'Shoes' | 'Bags' | 'Wallets' | 'Watches';
  price: number;
  description: string;
  images: { id: string; url: string; hint: string }[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type User = {
  name: string;
  phone: string;
  address: string;
};

export type Order = {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
};
