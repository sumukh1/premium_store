'use client';

import Link from 'next/link';
import { BaggageClaim, Heart, Search, User as UserIcon } from 'lucide-react';

import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from './icons/logo';
import { ThemeToggle } from './theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const { itemCount } = useCart();
  const { isLoggedIn, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-auto text-primary" />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/#products" className="transition-colors hover:text-primary">
              All
            </Link>
            <Link href="/#products" className="transition-colors hover:text-primary">
              Shoes
            </Link>
            <Link href="/#products" className="transition-colors hover:text-primary">
              Bags
            </Link>
            <Link href="/#products" className="transition-colors hover:text-primary">
              Watches
            </Link>
          </nav>
        </div>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
             <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-9" />
            </div>
          </div>
          <nav className="flex items-center">
             <ThemeToggle />
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <BaggageClaim className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
                <span className="sr-only">Shopping Bag</span>
              </Button>
            </Link>
            <Link href="/account/wishlist">
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>
            
            {isLoggedIn && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <UserIcon className="h-5 w-5" />
                     <span className="sr-only">User Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Hi, {user.name.split(' ')[0]}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/account"><DropdownMenuItem>My Account</DropdownMenuItem></Link>
                  <Link href="/account/orders"><DropdownMenuItem>My Orders</DropdownMenuItem></Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="icon">
                   <UserIcon className="h-5 w-5" />
                   <span className="sr-only">Login</span>
                </Button>
              </Link>
            )}

          </nav>
        </div>
      </div>
    </header>
  );
}
