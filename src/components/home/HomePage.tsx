'use client';

import Link from 'next/link';
import { Star, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useGetProducts } from '@/api/generated/queries';
import type { Product } from '@/api/generated/requests';

type HomeProduct = Product & { originalPrice?: number; discountPercent?: number };

type ApiProduct = {
  id?: number;
  _id?: number;
  title?: string;
  price?: number;
  oldPrice?: string | number;
  description?: string;
  category?: string;
  image?: string;
  rating?: number | { rate?: number; count?: number };
};

// Ürün Kartı Bileşeni (Tekrar kullanılabilirlik için)
const ProductCard = ({ product }: { product: HomeProduct }) => (
  <Link href={`/product/${product.id}`} className="group flex flex-col transition-all duration-200">
    <div className="relative aspect-[1/1.1] bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-4 md:p-6">
      <Image 
        src={product.image || 'https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop'} 
        alt={product.title || 'Product Image'} 
        width={400}
        height={400}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" 
      />
    </div>
    <h3 className="font-normal text-[16px] leading-[19px] capitalize text-black line-clamp-1 mb-1 md:mb-2">{product.title}</h3>
    
    {/* Yıldızlı Değerlendirme */}
    <div className="flex items-center gap-1.5 mb-2">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 md:w-4 md:h-4 ${
              i < Math.round(product.rating?.rate || 0)
                ? "fill-[#FFC633] text-[#FFC633]" 
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className="text-xs md:text-sm text-black/50 font-normal">{product.rating?.rate}/5</span>
    </div>

    {/* Fiyat ve İndirim */}
    <div className="flex items-center gap-3 mt-auto">
      <span className="text-lg md:text-xl font-normal text-black">${product.price?.toFixed(2)}</span>
      {product.originalPrice && (
        <>
          <span className="text-lg md:text-xl font-normal text-black/40 line-through">${product.originalPrice?.toFixed(2)}</span>
          <span className="bg-red-100/80 text-red-500 rounded-full px-3 py-1 text-[10px] md:text-xs font-normal">
            -{product.discountPercent}%
          </span>
        </>
      )}
    </div>
  </Link>
);

export default function HomePage() {
  const { data, isLoading, isError } = useGetProducts();

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center font-bold text-2xl">Loading Products...</div>;
  }
  if (isError || !data) {
    return <div className="h-screen flex items-center justify-center font-bold text-red-500">Failed to load products!</div>;
  }

  // API'den dönen veri direkt array olabilir veya { data: [...] } şeklinde bir obje olabilir
  const productList: ApiProduct[] = Array.isArray(data) ? (data as unknown as ApiProduct[]) : (data as unknown as { data?: ApiProduct[] })?.data || [];

  // Veriyi UI'ın beklediği HomeProduct formatına dönüştüren yardımcı fonksiyon
  const mapProduct = (p: ApiProduct): HomeProduct => ({
    id: p._id || p.id || 0,
    title: p.title || '',
    price: p.price || 0,
    description: p.description || '',
    category: p.category || '',
    image: p.image || 'https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop',
    rating: typeof p.rating === 'number' ? { rate: p.rating, count: 120 } : { rate: p.rating?.rate || 0, count: p.rating?.count || 0 },
    originalPrice: p.oldPrice ? parseFloat(p.oldPrice.toString()) : (p.price || 0) * 1.2,
    discountPercent: p.oldPrice && p.price ? Math.round(((parseFloat(p.oldPrice.toString()) - p.price) / parseFloat(p.oldPrice.toString())) * 100) : 20
  });

  const topProducts: HomeProduct[] = productList.slice(0, 4).map(mapProduct);
  const sellingProducts: HomeProduct[] = productList.slice(4, 8).map(mapProduct);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="bg-[#F2F0F1] pt-4 md:pt-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-stretch">
          <div className="md:w-1/2 space-y-6 md:space-y-8 z-10 py-8 md:py-16 flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl lg:text-[64px] font-bold tracking-[-0.04em] leading-[1.1] text-black">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>
            <p className="text-black/60 font-normal text-[16px] leading-[22px] md:max-w-[545px]">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            <Link href="/category" className="flex items-center justify-center bg-black text-white w-[210px] h-[52px] rounded-[62px] px-[54px] py-[16px] gap-[12px] font-medium hover:bg-black/80 transition-colors">
              Shop Now
            </Link>
            
            {/* Stats */}
            <div className="flex flex-wrap md:flex-nowrap items-center gap-y-6 md:gap-[32px] pt-4 md:pt-8 md:w-[596px] md:h-[74px]">
              <div className="pr-6 md:pr-[32px] md:border-r border-black/10">
                <h3 className="text-3xl md:text-4xl font-semibold text-black">200+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">International Brands</p>
              </div>
              <div className="px-6 md:px-0 md:pr-[32px] border-l md:border-l-0 md:border-r border-black/10">
                <h3 className="text-3xl md:text-4xl font-semibold text-black">2,000+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">High-Quality Products</p>
              </div>
              <div className="pl-6 md:pl-0 border-l md:border-none border-black/10 w-full md:w-auto text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-semibold text-black">30,000+</h3>
                <p className="text-black/60 text-xs md:text-sm mt-1">Happy Customers</p>
              </div>
            </div>
          </div>
          
          {/* Model & Sparkles Placeholder */}
          <div className="md:w-1/2 relative h-[500px] md:h-[700px] w-full mt-10 md:mt-0 overflow-hidden">
            <div className="absolute top-10 right-8 md:right-12 z-20 animate-pulse">
              <Star className="w-16 h-16 md:w-24 md:h-24 fill-black text-black" />
            </div>
            <div className="absolute top-1/2 left-4 md:left-8 z-20 animate-pulse delay-75">
              <Star className="w-10 h-10 md:w-14 md:h-14 fill-black text-black" />
            </div>
            <Image 
              src="/assets/images/hero-model.jpg" 
              alt="Stylish fashion model in trendy clothes" 
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
        <h2 className="text-4xl md:text-[48px] font-black tracking-[-0.04em] leading-none uppercase text-center mb-10 text-black mx-auto">NEW ARRIVALS</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {topProducts.map((product) => (
            <ProductCard key={`new-${product.id}`} product={product} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/category" className="flex items-center justify-center px-12 py-3.5 rounded-full border border-black/10 font-medium text-black hover:bg-gray-50 transition-colors w-full md:w-[218px]">
            View All
          </Link>
        </div>
      </section>

      {/* Ayrıcı Çizgi (Divider) */}
      <div className="max-w-7xl mx-auto px-4">
        <hr className="border-black/10" />
      </div>

      {/* TOP SELLING */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-[48px] font-black tracking-[-0.04em] leading-none uppercase text-center mb-10 text-black mx-auto">TOP SELLING</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {sellingProducts.map((product) => (
            <ProductCard key={`top-${product.id}`} product={product} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/category" className="flex items-center justify-center px-12 py-3.5 rounded-full border border-black/10 font-medium text-black hover:bg-gray-50 transition-colors w-full md:w-[218px]">
            View All
          </Link>
        </div>
      </section>

      {/* 3. BROWSE BY DRESS STYLE */}
      <section className="pb-12 md:pb-20 max-w-7xl mx-auto px-4">
        <div className="bg-[#F0F0F0] rounded-[40px] p-6 md:p-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase text-center mb-10 text-black tracking-tighter">BROWSE BY dress STYLE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Satır 1 */}
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-1 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10 capitalize">Casual</h3>
              <Image src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop" alt="Casual fashion style" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
             </div>
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-2 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10 capitalize">Formal</h3>
              <Image src="/assets/images/formal.png" alt="Formal fashion style" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
            {/* Satır 2 */}
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-2 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10 capitalize">Party</h3>
              <Image src="/assets/images/party.png" alt="Party fashion style" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
            <div className="relative rounded-[20px] bg-white h-[190px] md:h-[289px] overflow-hidden md:col-span-1 group">
              <h3 className="absolute top-6 left-6 text-2xl md:text-3xl font-bold text-black z-10 capitalize">Gym</h3>
              <Image src="/assets/images/gym.png" alt="Gym and activewear fashion" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="absolute right-0 top-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-500 z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS (Müşteri Yorumları) */}
      <section className="max-w-full mx-auto py-12 md:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8 md:mb-10">
            <h2 className="text-4xl font-black uppercase text-black tracking-tighter">OUR HAPPY CUSTOMERS</h2>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full bg-gray-100/50 hover:bg-gray-100 flex items-center justify-center text-black transition-colors"><ArrowLeft className="w-6 h-6" /></button>
              <button className="w-10 h-10 rounded-full bg-gray-100/50 hover:bg-gray-100 flex items-center justify-center text-black transition-colors"><ArrowRight className="w-6 h-6" /></button>
            </div>
          </div>
        </div>
        
        {/* Gradient Mask Overlays */}
        <div className="absolute left-0 top-0 h-full w-[150px] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-[150px] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex justify-center gap-6">
          {/* Yorum Kartları */}
          {[
            { id: 1, name: "Sarah M.", text: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\"" },
            { id: 2, name: "Alex K.", text: "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\"" },
            { id: 3, name: "James L.", text: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\"" },
            { id: 4, name: "Emily R.", text: "\"The quality of the materials is fantastic. I've washed my t-shirts multiple times and they still look brand new. Definitely my go-to store for basics.\"" },
            { id: 5, name: "Michael B.", text: "\"Fast shipping and excellent customer service. Had an issue with sizing and they replaced it immediately without any hassle. Highly recommended!\"" },
            // 3 net + 2 yarım kart görünümü için 5 kart render ediyoruz.
          ].slice(0, 5).map((item) => (
            <div key={item.id} className="w-[380px] shrink-0 p-8 rounded-[20px] border border-black/10 bg-white">
              <div className="flex gap-1 text-[#FFC633] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <div className="flex items-center gap-1.5 mb-3 text-black">
                <span className="font-normal text-xl">{item.name}</span>
                <CheckCircle2 className="w-5 h-5 text-white fill-green-500" />
              </div>
              <p className="text-black/60 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}