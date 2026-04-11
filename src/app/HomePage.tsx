'use client';

import Link from 'next/link';
import { Product } from './useCartStore';
import { Star, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

// Ürün tipini indirim gösterecek şekilde geçici olarak genişletiyoruz
type HomeProduct = Product & { originalPrice?: number; discountPercent?: number };

const DUMMY_PRODUCTS: HomeProduct[] = [
  {
    id: 1,
    title: "Classic Everyday Backpack",
    price: 109.95,
    description: "A perfect pack for everyday use and outdoor walks.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    rating: { rate: 3.9, count: 120 }
  },
  {
    id: 2,
    title: "Mens Casual Slim Fit T-Shirt",
    price: 120,
    originalPrice: 150,
    discountPercent: 20,
    description: "Slim-fitting style, lightweight & soft fabric for everyday wear.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
    rating: { rate: 4.1, count: 259 }
  },
  {
    id: 3,
    title: "Mens Premium Cotton Jacket",
    price: 55.99,
    description: "Great outerwear jacket for Spring, Autumn, and Winter.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    rating: { rate: 4.7, count: 500 }
  },
  {
    id: 4,
    title: "Mens Casual Slim Fit Top",
    price: 15.99,
    originalPrice: 19.99,
    discountPercent: 20,
    description: "Comfortable and casual slim fit top for men.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    rating: { rate: 2.1, count: 430 }
  }
];

// Ürün Kartı Bileşeni (Tekrar kullanılabilirlik için)
const ProductCard = ({ product }: { product: HomeProduct }) => (
  <Link href={`/product/${product.id}`} className="group flex flex-col transition-all duration-200">
    <div className="relative aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-6">
      <Image 
        src={product.image || ''} 
        alt={product.title || 'Ürün'} 
        width={400}
        height={400}
        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 mix-blend-multiply" 
      />
    </div>
    <h3 className="font-bold text-black text-base sm:text-lg line-clamp-1 mb-1">{product.title}</h3>
    
    {/* Yıldızlı Değerlendirme */}
    <div className="flex items-center gap-1 mb-2">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.round(product.rating?.rate || 0)
                ? "fill-[#FFC633] text-[#FFC633]" 
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-black/60 font-medium ml-1">{product.rating?.rate}/5</span>
    </div>

    {/* Fiyat ve İndirim */}
    <div className="flex items-center gap-3 mt-auto">
      <span className="text-2xl font-bold text-black">${product.price?.toFixed(2)}</span>
      {product.originalPrice && (
        <>
          <span className="text-2xl font-bold text-black/40 line-through">${product.originalPrice?.toFixed(2)}</span>
          <span className="bg-red-100 text-red-500 rounded-full px-3 py-1 text-xs font-bold">
            -{product.discountPercent}%
          </span>
        </>
      )}
    </div>
  </Link>
);

export default function HomePage() {
  const products = DUMMY_PRODUCTS;

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="bg-[#F2F0F1] pt-10 md:pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-stretch">
          <div className="md:w-1/2 space-y-6 md:space-y-8 z-10 py-10 md:py-24 flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl lg:text-[64px] font-black tracking-tighter leading-[1.1] text-black">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>
            <p className="text-black/60 max-w-md leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            <button className="bg-black text-white px-12 py-4 rounded-full font-medium w-full md:w-auto hover:bg-black/80 transition-colors">
              Shop Now
            </button>
            
            {/* Stats */}
            <div className="flex flex-wrap md:flex-nowrap items-center gap-y-6 pt-4 md:pt-8 divide-x divide-black/10">
              <div className="pr-6 md:pr-8">
                <h3 className="text-3xl md:text-4xl font-bold text-black">200+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">International Brands</p>
              </div>
              <div className="px-6 md:px-8">
                <h3 className="text-3xl md:text-4xl font-bold text-black">2,000+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">High-Quality Products</p>
              </div>
              <div className="pl-6 md:pl-8 border-none md:border-solid w-full md:w-auto text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-black">30,000+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">Happy Customers</p>
              </div>
            </div>
          </div>
          
          {/* Model & Sparkles Placeholder */}
          <div className="md:w-1/2 relative h-[500px] md:h-[700px] w-full mt-10 md:mt-0">
            <div className="absolute top-10 right-8 md:right-12 z-20 animate-pulse">
              <Star className="w-16 h-16 md:w-24 md:h-24 fill-black text-black" />
            </div>
            <div className="absolute top-1/2 left-4 md:left-8 z-20 animate-pulse delay-75">
              <Star className="w-10 h-10 md:w-14 md:h-14 fill-black text-black" />
            </div>
            {/* Güvenli Placeholder Görsel */}
            <Image 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
              alt="Fashion Model" 
              fill
              className="absolute inset-0 w-full h-full object-cover object-top z-10"
            />
          </div>
        </div>
      </section>

      {/* BRANDS BAR */}
      <div className="bg-black py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-10 flex flex-wrap justify-between items-center gap-6 text-white font-serif text-2xl md:text-4xl">
          <span className="tracking-widest">VERSACE</span>
          <span className="tracking-widest font-black">ZARA</span>
          <span className="tracking-widest font-bold">GUCCI</span>
          <span className="tracking-widest font-bold">PRADA</span>
          <span className="tracking-widest">CALVIN KLEIN</span>
        </div>
      </div>

      {/* 2. NEW ARRIVALS */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-center mb-10 text-black tracking-tighter">New Arrivals</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button className="px-16 py-3.5 rounded-full border border-black/10 font-medium text-black hover:bg-gray-50 transition-colors w-full md:w-auto">
            View All
          </button>
        </div>
      </section>

      {/* TOP SELLING */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-center mb-10 text-black tracking-tighter">Top Selling</h2>
        {/* Dummy listeyi ters çevirerek farklı gösterelim */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {[...products].reverse().map((product) => (
            <ProductCard key={`top-${product.id}`} product={product} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button className="px-16 py-3.5 rounded-full border border-black/10 font-medium text-black hover:bg-gray-50 transition-colors w-full md:w-auto">
            View All
          </button>
        </div>
      </section>

      {/* 3. BROWSE BY DRESS STYLE */}
      <section className="pb-12 md:pb-20 max-w-7xl mx-auto px-4">
        <div className="bg-[#F0F0F0] rounded-[40px] p-6 md:p-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase text-center mb-10 text-black tracking-tighter">Browse By Dress Style</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Satır 1 */}
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-1 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10">Casual</h3>
              <Image src="https://images.unsplash.com/photo-1550614000-4b95d466f911?q=80&w=800&auto=format&fit=crop" alt="Casual" fill className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-2 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10">Formal</h3>
              <Image src="https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=800&auto=format&fit=crop" alt="Formal" fill className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
            {/* Satır 2 */}
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-2 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10">Party</h3>
              <Image src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=800&auto=format&fit=crop" alt="Party" fill className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-1 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10">Gym</h3>
              <Image src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" alt="Gym" fill className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS (Müşteri Yorumları) */}
      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-20 overflow-x-visible bg-white">
        <div className="flex justify-between items-center mb-8 md:mb-10 gap-4">
          <h2 className="text-3xl md:text-5xl font-black uppercase text-black tracking-tighter">Our Happy Customers</h2>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-black transition-colors"><ArrowLeft className="w-6 h-6" /></button>
            <button className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-black transition-colors"><ArrowRight className="w-6 h-6" /></button>
          </div>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {/* Yorum Kartları */}
          {[1, 2, 3].map((item) => (
            <div key={item} className="min-w-[300px] md:min-w-[400px] p-6 md:p-8 rounded-[20px] border border-black/10 snap-center">
              <div className="flex gap-1 text-[#FFC633] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <div className="flex items-center gap-1.5 mb-3 text-black">
                <span className="font-bold text-xl">Sarah M.</span>
                <CheckCircle2 className="w-6 h-6 text-white fill-green-500" />
              </div>
              <p className="text-black/60 leading-relaxed">
                &quot;I&apos;m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I&apos;ve bought has exceeded my expectations.&quot;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}