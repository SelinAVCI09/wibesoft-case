'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore, Product } from '@/app/useCartStore';
import { useState, useEffect, useRef } from 'react';

export default function Header() {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [isTopBannerVisible, setIsTopBannerVisible] = useState(true);

  // --- CANLI ARAMA (LIVE SEARCH) STATE'LERİ ---
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // React Query Provider hatasını atlamak için en basit (standart) fetch yöntemini kullanıyoruz.
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Varsayılan olarak true yapıyoruz

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + '/products')
      .then((res) => res.json())
      .then((data) => {
        // Gelen verinin kesinlikle dizi (array) olmasını garanti altına alıyoruz
        setProducts(Array.isArray(data) ? data : data?.products || data?.data || []);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const filteredProducts = Array.isArray(products)
    ? products.filter((product: Product) =>
        product.title?.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5) // En fazla 5 sonuç göster
    : [];

  // Dışarı tıklandığında açılır menüyü kapat
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

          {/* Middle-Right: Search Bar (Live Search) */}
          <div className="hidden md:flex flex-grow max-w-[500px] relative" ref={dropdownRef}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              className="w-full bg-[#F0F0F0] rounded-full py-2.5 pl-12 pr-10 outline-none text-black placeholder:text-gray-500"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
            
            {/* Arama Sonuçları Dropdown */}
            {isDropdownOpen && searchTerm.trim().length > 0 && (
              <div className="absolute top-[120%] left-0 w-full bg-white rounded-2xl shadow-xl border border-black/10 overflow-hidden z-50">
                {isLoading ? (
                  <div className="px-4 py-6 text-center text-black/60 text-sm">
                    Ürünler aranıyor...
                  </div>
                ) : filteredProducts && filteredProducts.length > 0 ? (
                  <div className="flex flex-col">
                    {filteredProducts.map((product: Product, index: number) => {
                      const productId = product.id || (product as Product & { _id?: number | string })._id;
                      return (
                        <Link key={productId || `search-result-${index}`} href={`/product/${productId}`} onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors border-b last:border-0 border-black/5">
                          <div className="w-10 h-10 relative bg-[#F0EEED] rounded-lg overflow-hidden shrink-0">
                            <Image src={product.image || 'https://via.placeholder.com/40'} alt={product.title || 'Product'} fill sizes="40px" className="object-cover mix-blend-multiply" />
                          </div>
                          <span className="text-sm font-medium text-black line-clamp-1">
                            {product.title}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center text-black/60 text-sm">
                    &quot;{searchTerm}&quot; ile eşleşen ürün bulunamadı.
                  </div>
                )}
              </div>
            )}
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