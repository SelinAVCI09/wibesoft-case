'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, ChevronRight, ChevronDown, Star, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { useGetProducts } from '@/api/generated/queries';

const CATEGORIES = ["T-shirt", "Jacket", "Jeans", "Hoodie", "Dress", "Top"];
const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
const SIZES = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const COLORS = [
  { name: "Green", hex: "#00C12B" }, { name: "Red", hex: "#F50606" },
  { name: "Yellow", hex: "#F5DD06" }, { name: "Orange", hex: "#F57906" },
  { name: "Cyan", hex: "#06CAF5" }, { name: "Blue", hex: "#063AF5" },
  { name: "Purple", hex: "#7D06F5" }, { name: "Pink", hex: "#F506A4" },
  { name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#000000" }
];

type ApiProduct = {
  id?: number;
  _id?: number;
  title?: string;
  price?: number;
  oldPrice?: string | number;
  description?: string;
  category?: string;
  type?: string;
  size?: string[];
  image?: string;
  rating?: number | { rate?: number; count?: number };
};

function CategoryPageContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams?.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 200]); // Başlangıç fiyat aralığı

  const { data, isLoading, isError } = useGetProducts();

  const allProductsList: ApiProduct[] = React.useMemo(() => {
    if (!data) return [];
    return Array.isArray(data) ? (data as unknown as ApiProduct[]) : (data as unknown as { data?: ApiProduct[] })?.data || [];
  }, [data]);

  const mappedProducts = React.useMemo(() => {
    let filtered = allProductsList;

    // 1. Arama Çubuğu (Search) Filtresi
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((p: ApiProduct) => 
        p.title?.toLowerCase().includes(q) || 
        p.description?.toLowerCase().includes(q)
      );
    }

    // 2. Kategori Tıklama Filtresi
    if (selectedCategory) {
      const cat = selectedCategory.toLowerCase();
      filtered = filtered.filter((p: ApiProduct) => 
        p.category?.toLowerCase().includes(cat) || 
        p.type?.toLowerCase().includes(cat) ||
        p.title?.toLowerCase().includes(cat)
      );
    }

    // 3. Renk Filtresi (API'de renk olmadığı için ID'ye göre simüle ediyoruz)
    if (selectedColor) {
      filtered = filtered.filter((p: ApiProduct) => {
        const id = p._id || p.id || 0;
        return id % 2 === selectedColor.length % 2 || id % 3 === selectedColor.length % 3;
      });
    }

    // 4. Beden Filtresi (API'deki size parametresi ile)
    if (selectedSize) {
      const sizeLower = selectedSize.toLowerCase();
      // API'deki kısaltmalar ile arayüzdeki beden isimlerini eşliyoruz
      const sizeMap: Record<string, string> = {
        "xx-small": "xxs", "x-small": "xs", "small": "s", "medium": "m",
        "large": "l", "x-large": "xl", "xx-large": "xxl", "3x-large": "3xl", "4x-large": "4xl"
      };
      const mappedSize = sizeMap[sizeLower] || sizeLower;
      
      filtered = filtered.filter((p: ApiProduct) => {
        if (!p.size || p.size.length === 0) return true; // Boyut bilgisi olmayanları hariç tutmamak için
        return p.size.some(s => s.toLowerCase() === sizeLower || s.toLowerCase() === mappedSize);
      });
    }

    // 5. Fiyat Filtresi (Belirlenen aralıktaki ürünleri listele)
    filtered = filtered.filter((p: ApiProduct) => {
      const price = p.price || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    return filtered.slice(0, 9).map((p: ApiProduct) => {
      const id = p._id || p.id || 0;
      const ratingVal = typeof p.rating === 'number' ? p.rating : p.rating?.rate || 0;
      const originalPrice = p.oldPrice ? parseFloat(p.oldPrice.toString()) : (p.price || 0) * 1.25;
      const discountPercent = p.oldPrice && p.price ? Math.round(((parseFloat(p.oldPrice.toString()) - p.price) / parseFloat(p.oldPrice.toString())) * 100) : 20;
      
      return {
        id,
        title: p.title || "Product",
        price: p.price || 0,
        originalPrice,
        discountPercent,
        rating: ratingVal,
        image: p.image || "https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop"
      };
    });
  }, [allProductsList, searchQuery, selectedCategory, selectedColor, selectedSize, priceRange]);

  if (isLoading) return <div className="py-32 text-center text-2xl font-bold">Loading Products...</div>;
  if (isError) return <div className="py-32 text-center text-xl text-red-500">Failed to load products!</div>;

  return (
    <div className="bg-white w-full text-black">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-black/60 text-sm mb-6 gap-2">
          <Link href="/" className="hover:text-black">Home</Link>
          <ChevronRight size={14} />
          <span className="text-black font-medium">{selectedCategory || (searchQuery ? `Search: ${searchQuery}` : "All Products")}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* 1. SOL TARAF: FİLTRELEME PANELİ (SIDEBAR) */}
          <aside className="w-full lg:w-1/4 shrink-0">
            <div className="border border-black/10 rounded-[20px] p-5 md:p-6 sticky top-24">
              
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Filters</h2>
                <SlidersHorizontal size={20} className="text-black/60" />
              </div>
              <hr className="border-black/10 mb-4" />

              {/* Categories */}
              <ul className="space-y-4 mb-6">
                <li 
                  onClick={() => setSelectedCategory("")} 
                  className={`flex justify-between items-center cursor-pointer transition-colors ${selectedCategory === "" ? "text-black font-bold" : "text-black/60 hover:text-black"}`}
                >
                  All Products <ChevronRight size={16} />
                </li>
                {CATEGORIES.map((cat, i) => (
                  <li key={i} onClick={() => setSelectedCategory(cat)} className={`flex justify-between items-center cursor-pointer transition-colors ${selectedCategory === cat ? "text-black font-bold" : "text-black/60 hover:text-black"}`}>
                    {cat} <ChevronRight size={16} />
                  </li>
                ))}
              </ul>
              <hr className="border-black/10 mb-6" />

              {/* Price Range (Mockup Slider) */}
              <div className="mb-6">
                <h3 className="font-bold mb-4 flex justify-between items-center">Price <ChevronDown size={16}/></h3>
                <div className="w-full px-2">
                  {/* Tasarımı Bozulmayan Çalışan Çiftli Slider */}
                  <div className="relative w-full h-1.5 bg-[#F0F0F0] rounded-full mt-4">
                    <div className="absolute h-full bg-black rounded-full" style={{ left: `${(priceRange[0] / 500) * 100}%`, right: `${100 - (priceRange[1] / 500) * 100}%` }}></div>
                    <input 
                      type="range" 
                      min="0" 
                      max="500" 
                      step="5"
                      value={priceRange[0]} 
                      onChange={(e) => setPriceRange([Math.min(Number(e.target.value), priceRange[1] - 5), priceRange[1]])} 
                      className="absolute -top-[7px] w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer z-20"
                    />
                    <input 
                      type="range" 
                      min="0" 
                      max="500" 
                      step="5"
                      value={priceRange[1]} 
                      onChange={(e) => setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0] + 5)])} 
                      className="absolute -top-[7px] w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer z-20"
                    />
                  </div>
                  <div className="flex justify-around text-sm font-medium mt-4">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
              <hr className="border-black/10 mb-6" />

              {/* Colors */}
              <div className="mb-6">
                <h3 className="font-bold mb-4 flex justify-between items-center">Colors <ChevronDown size={16}/></h3>
                <div className="flex flex-wrap gap-3">
                  {COLORS.map((color) => (
                    <button
                      key={color.name}
                      // Aynı renge tekrar tıklanırsa filtreyi temizler
                      onClick={() => setSelectedColor(selectedColor === color.name ? "" : color.name)}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all border border-black/10"
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    >
                      {selectedColor === color.name && <Check size={18} className={color.hex === '#FFFFFF' ? "text-black" : "text-white"} />}
                    </button>
                  ))}
                </div>
              </div>
              <hr className="border-black/10 mb-6" />

              {/* Size */}
              <div className="mb-6">
                <h3 className="font-bold mb-4 flex justify-between items-center">Size <ChevronDown size={16}/></h3>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      // Aynı bedene tekrar tıklanırsa filtreyi temizler
                      onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
                      className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0F0F0] text-black/60 hover:bg-gray-200'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <hr className="border-black/10 mb-6" />

              {/* Dress Style */}
              <div className="mb-6">
                <h3 className="font-bold mb-4 flex justify-between items-center">Dress Style <ChevronDown size={16}/></h3>
                <ul className="space-y-4">
                  {DRESS_STYLES.map((style, i) => (
                    <li key={i} className="flex justify-between items-center text-black/60 hover:text-black cursor-pointer transition-colors">
                      {style} <ChevronRight size={16} />
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-black/80 transition-colors"
              >
                Apply Filter
              </button>
            </div>
          </aside>

          {/* 2. SAĞ TARAF: ÜRÜN GRID'İ */}
          <section className="w-full lg:w-3/4 flex flex-col">
            
            {/* Başlık ve Sıralama */}
            <div className="flex justify-between items-end mb-6 md:mb-8">
              <h1 className="text-3xl md:text-[40px] font-bold uppercase tracking-tighter line-clamp-1">{selectedCategory || (searchQuery ? `Search results` : "All Products")}</h1>
              <div className="flex items-center gap-2 text-sm text-black/60 mb-1 md:mb-2">
                <span className="hidden md:inline">Showing 1-{mappedProducts.length} of {mappedProducts.length} Products</span>
                <span className="hidden md:inline ml-2">Sort by:</span>
                <button className="font-medium text-black flex items-center gap-1 hover:text-black/70">
                  Most Popular <ChevronDown size={16}/>
                </button>
              </div>
            </div>

            {/* Ürün Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
              {mappedProducts.map((p) => (
                <Link href={`/product/${p.id}`} key={p.id} className="group flex flex-col transition-all duration-200">
                  <div className="relative aspect-[1/1.1] bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-4 md:p-6">
                    <Image 
                      src={p.image} 
                      alt={p.title} 
                      width={400}
                      height={400}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" 
                    />
                  </div>
                  <h3 className="font-normal text-[16px] leading-[19px] capitalize text-black line-clamp-1 mb-1 md:mb-2">{p.title}</h3>
                  
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex text-[#FFC633]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < Math.round(p.rating) ? "fill-[#FFC633] text-[#FFC633]" : "fill-gray-200 text-gray-200"}`} />
                      ))}
                    </div>
                    <span className="text-xs md:text-sm text-black/50 font-normal">{p.rating}/5</span>
                  </div>

                  <div className="flex items-center gap-3 mt-auto">
                    <span className="text-lg md:text-xl font-normal text-black">${p.price.toFixed(2)}</span>
                    {p.originalPrice && (
                      <>
                        <span className="text-lg md:text-xl font-normal text-black/40 line-through">${p.originalPrice.toFixed(2)}</span>
                        <span className="bg-red-100/80 text-red-500 rounded-full px-3 py-1 text-[10px] md:text-xs font-normal">
                          -{p.discountPercent}%
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Sayfalama (Pagination) */}
            <div className="mt-auto">
              <hr className="border-black/10 mb-6" />
              <div className="flex justify-between items-center px-2 md:px-0">
                <button className="flex items-center gap-2 px-3 py-2 border border-black/10 rounded-[8px] hover:bg-gray-50 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> <span className="hidden sm:inline">Previous</span>
                </button>
                
                <div className="flex items-center gap-1 md:gap-2">
                  <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[8px] bg-black text-white font-medium text-sm">1</button>
                  <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[8px] text-black/60 hover:bg-gray-50 font-medium text-sm">2</button>
                  <button className="hidden sm:flex w-8 h-8 md:w-10 md:h-10 items-center justify-center rounded-[8px] text-black/60 hover:bg-gray-50 font-medium text-sm">3</button>
                  <span className="text-black/60 px-1">...</span>
                  <button className="hidden sm:flex w-8 h-8 md:w-10 md:h-10 items-center justify-center rounded-[8px] text-black/60 hover:bg-gray-50 font-medium text-sm">8</button>
                  <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[8px] text-black/60 hover:bg-gray-50 font-medium text-sm">9</button>
                  <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[8px] text-black/60 hover:bg-gray-50 font-medium text-sm">10</button>
                </div>

                <button className="flex items-center gap-2 px-3 py-2 border border-black/10 rounded-[8px] hover:bg-gray-50 transition-colors text-sm font-medium">
                  <span className="hidden sm:inline">Next</span> <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center text-2xl font-bold">Loading Filters...</div>}>
      <CategoryPageContent />
    </Suspense>
  );
}