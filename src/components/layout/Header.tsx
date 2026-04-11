'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, Search, User, X, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  return (
    <div className="sticky top-0 z-50 flex flex-col">
      {/* Top Banner */}
      {isBannerVisible && (
        <div className="bg-black text-white text-xs sm:text-sm py-2 px-4 flex justify-center items-center relative">
          <p className="text-center font-light">
            Sign up and get 20% off to your first order.{' '}
            <Link href="/signup" className="underline font-medium ml-1 hover:text-gray-300">
              Sign Up Now
            </Link>
          </p>
          <button 
            onClick={() => setIsBannerVisible(false)} 
            className="absolute right-4 sm:right-8 text-white hover:text-gray-300 transition-colors"
            aria-label="Close banner"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
          
          {/* Left: Hamburger (Mobile) & Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="md:hidden text-black hover:text-gray-700 transition-colors" aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="text-2xl md:text-3xl font-black tracking-tighter text-black">
              SHOP.CO
            </Link>
          </div>

          {/* Middle: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/shop" className="text-black text-base flex items-center gap-1 hover:text-gray-600 transition-colors">
              Shop <ChevronDown className="w-4 h-4" />
            </Link>
            <Link href="/on-sale" className="text-black text-base hover:text-gray-600 transition-colors">On Sale</Link>
            <Link href="/new-arrivals" className="text-black text-base hover:text-gray-600 transition-colors">New Arrivals</Link>
            <Link href="/brands" className="text-black text-base hover:text-gray-600 transition-colors">Brands</Link>
          </nav>

          {/* Middle-Right: Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md bg-[#F0F0F0] rounded-full items-center px-4 py-2.5">
            <Search className="w-5 h-5 text-gray-400 mr-2.5" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent w-full outline-none text-black placeholder:text-gray-500 text-sm md:text-base"
            />
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Icon (Mobile) */}
            <button className="md:hidden text-black hover:text-gray-700 transition-colors" aria-label="Search">
              <Search className="w-6 h-6 sm:w-6 sm:h-6" />
            </button>
            <Link href="/cart" className="text-black hover:text-gray-700 transition-colors" aria-label="Cart">
              <ShoppingCart className="w-6 h-6 sm:w-6 sm:h-6" />
            </Link>
            <Link href="/profile" className="text-black hover:text-gray-700 transition-colors" aria-label="Profile">
              <User className="w-6 h-6 sm:w-6 sm:h-6" />
            </Link>
          </div>

        </div>
      </header>
    </div>
  );
}