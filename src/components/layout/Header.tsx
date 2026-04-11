'use client';

import Link from 'next/link';
import { ShoppingCart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/app/useCartStore';
import { useState } from 'react';

export default function Header() {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [isTopBannerVisible, setIsTopBannerVisible] = useState(true);

  return (
    <div className="sticky top-0 z-50">
      {/* Top Banner */}
      {isTopBannerVisible && (
        <div className="bg-black text-white text-sm py-2.5 px-4 flex items-center justify-center relative">
          <p className="text-center text-xs sm:text-sm">
            Sign up and get 20% off to your first order.{' '}
            <Link href="/category" className="font-medium underline underline-offset-4 hover:text-gray-300 transition-colors">
              Sign Up Now
            </Link>
          </p>
          <button onClick={() => setIsTopBannerVisible(false)} className="absolute right-4 hidden sm:block hover:text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header className="bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-10">
          
          {/* Left: Mobile Menu & Logo */}
          <div className="flex items-center gap-4">
            <button className="md:hidden text-black hover:text-black/70">
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="text-2xl md:text-3xl font-black text-black tracking-tighter">
              SHOP.CO
            </Link>
          </div>

          {/* Middle: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-base text-black">
            <Link href="/category" className="flex items-center gap-1 hover:text-black/60 transition-colors">
              Shop <ChevronDown className="w-4 h-4" />
            </Link>
            <Link href="/category" className="hover:text-black/60 transition-colors">On Sale</Link>
            <Link href="/category" className="hover:text-black/60 transition-colors">New Arrivals</Link>
            <Link href="/category" className="hover:text-black/60 transition-colors">Brands</Link>
          </nav>

          {/* Middle-Right: Search Bar */}
          <div className="hidden md:flex flex-grow max-w-[500px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search for products..." 
              className="w-full bg-[#F0F0F0] rounded-full py-2.5 pl-12 pr-4 outline-none text-black placeholder:text-gray-500"
            />
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-3 sm:gap-5 text-black">
            <button className="md:hidden hover:text-black/60 transition-colors"><Search className="w-6 h-6" /></button>
            <Link href="/cart" className="relative hover:text-black/60 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{totalItems}</span>
              )}
            </Link>
            <button className="hover:text-black/60 transition-colors"><User className="w-6 h-6" /></button>
          </div>
        </div>
      </header>
    </div>
  );
}