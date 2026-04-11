'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SlidersHorizontal, ChevronRight, ChevronDown, Star, Check, ArrowLeft, ArrowRight } from 'lucide-react';

const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
const SIZES = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const COLORS = [
  { name: "Green", hex: "#00C12B" }, { name: "Red", hex: "#F50606" },
  { name: "Yellow", hex: "#F5DD06" }, { name: "Orange", hex: "#F57906" },
  { name: "Cyan", hex: "#06CAF5" }, { name: "Blue", hex: "#063AF5" },
  { name: "Purple", hex: "#7D06F5" }, { name: "Pink", hex: "#F506A4" },
  { name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#000000" }
];

// Örnek Ürün Datası
const PRODUCTS = [
  { id: 1, title: "Gradient Graphic T-shirt", price: 145, rating: 3.5, images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80"] },
  { id: 2, title: "Polo with Tipping Details", price: 180, rating: 4.5, images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80"] },
  { id: 3, title: "Black Striped T-shirt", price: 120, originalPrice: 150, discountPercent: 20, rating: 5.0, images: ["https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=400&q=80"] },
  { id: 4, title: "Skinny Fit Jeans", price: 240, originalPrice: 260, discountPercent: 20, rating: 3.5, images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80"] },
  { id: 5, title: "Checkered Shirt", price: 180, rating: 4.5, images: ["https://images.unsplash.com/photo-1596755094514-f87e32f85f98?auto=format&fit=crop&w=400&q=80"] },
  { id: 6, title: "Sleeve Striped T-shirt", price: 130, originalPrice: 160, discountPercent: 30, rating: 4.5, images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80"] },
  { id: 7, title: "Vertical Striped Shirt", price: 212, originalPrice: 232, discountPercent: 20, rating: 5.0, images: ["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=400&q=80"] },
  { id: 8, title: "Courage Graphic T-shirt", price: 145, rating: 4.0, images: ["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"] },
  { id: 9, title: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, images: ["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=400&q=80"] },
];

export default function CategoryPage() {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("Large");

  return (
    <div className="bg-white w-full text-black">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-black/60 text-sm mb-6 gap-2">
          <Link href="/" className="hover:text-black">Home</Link>
          <ChevronRight size={14} />
          <span className="text-black font-medium">Casual</span>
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
                {CATEGORIES.map((cat, i) => (
                  <li key={i} className="flex justify-between items-center text-black/60 hover:text-black cursor-pointer transition-colors">
                    {cat} <ChevronRight size={16} />
                  </li>
                ))}
              </ul>
              <hr className="border-black/10 mb-6" />

              {/* Price Range (Mockup Slider) */}
              <div className="mb-6">
                <h3 className="font-bold mb-4 flex justify-between items-center">Price <ChevronDown size={16}/></h3>
                <div className="w-full px-2">
                  <div className="relative w-full h-1.5 bg-[#F0F0F0] rounded-full">
                    <div className="absolute left-[20%] right-[30%] h-full bg-black rounded-full"></div>
                    <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-5 h-5 bg-black rounded-full border-4 border-white shadow-sm cursor-pointer"></div>
                    <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-5 h-5 bg-black rounded-full border-4 border-white shadow-sm cursor-pointer"></div>
                  </div>
                  <div className="flex justify-around text-sm font-medium mt-3">
                    <span>$50</span>
                    <span>$200</span>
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
                      onClick={() => setSelectedColor(color.name)}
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
                      onClick={() => setSelectedSize(size)}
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

              <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-black/80 transition-colors">
                Apply Filter
              </button>
            </div>
          </aside>

          {/* 2. SAĞ TARAF: ÜRÜN GRID'İ */}
          <section className="w-full lg:w-3/4 flex flex-col">
            
            {/* Başlık ve Sıralama */}
            <div className="flex justify-between items-end mb-6 md:mb-8">
              <h1 className="text-3xl md:text-[40px] font-bold uppercase tracking-tighter">Casual</h1>
              <div className="flex items-center gap-2 text-sm text-black/60 mb-1 md:mb-2">
                <span className="hidden md:inline">Showing 1-10 of 100 Products</span>
                <span className="hidden md:inline ml-2">Sort by:</span>
                <button className="font-medium text-black flex items-center gap-1 hover:text-black/70">
                  Most Popular <ChevronDown size={16}/>
                </button>
              </div>
            </div>

            {/* Ürün Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
              {PRODUCTS.map((p) => (
                <Link href={`/product/${p.id}`} key={p.id} className="group flex flex-col transition-all duration-200">
                  <div className="relative aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-4 md:p-6">
                    <Image 
                      src={p.images[0]} 
                      alt={p.title} 
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <h3 className="font-bold text-black text-sm md:text-lg line-clamp-1 mb-1">{p.title}</h3>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex text-[#FFC633]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < Math.round(p.rating) ? "fill-current" : "fill-gray-200 text-gray-200"} />
                      ))}
                    </div>
                    <span className="text-xs md:text-sm text-black/60 font-medium ml-1">{p.rating.toFixed(1)}/5</span>
                  </div>

                  <div className="flex items-center gap-2 mt-auto">
                    <span className="text-lg md:text-xl font-bold text-black">${p.price.toFixed(2)}</span>
                    {p.originalPrice && (
                      <>
                        <span className="text-sm md:text-base font-bold text-black/40 line-through">${p.originalPrice.toFixed(2)}</span>
                        <span className="bg-red-100 text-red-500 rounded-full px-2 py-0.5 text-[10px] md:text-xs font-bold">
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