/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, Check, Plus, Minus, Settings2, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/app/useCartStore';
import { useGetProductById, useGetProducts } from '@/api/generated/queries';

// Yorumlar Datası
const REVIEWS = [
  { id: 1, name: "Samantha D.", date: "August 14, 2023", text: "I absolutely love this! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to.", rating: 5 },
  { id: 2, name: "Alex M.", date: "August 15, 2023", text: "Exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this definitely gets a thumbs up from me.", rating: 5 },
  { id: 3, name: "Ethan R.", date: "August 16, 2023", text: "This is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect.", rating: 4 },
  { id: 4, name: "Olivia P.", date: "August 17, 2023", text: "As a UI/UX enthusiast, I value simplicity and functionality. This not only represents those principles but also feels great to wear.", rating: 5 },
  { id: 5, name: "Liam K.", date: "August 18, 2023", text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect.", rating: 4 },
  { id: 6, name: "Ava H.", date: "August 19, 2023", text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail.", rating: 5 },
];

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
  size?: string[];
  colors?: { name: string, hex: string }[];
};

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params?.id) || 1;
  
  const { data: rawProduct, isLoading, isError } = useGetProductById({ path: { id: productId } });
  const { data: allProducts } = useGetProducts();

  // API'den dönen tüm ürünler listesi (eski veya yeni API yapısına uygun güvenli kontrol)
  const allProductsList: ApiProduct[] = React.useMemo(() => {
    if (!allProducts) return [];
    return Array.isArray(allProducts) ? (allProducts as unknown as ApiProduct[]) : (allProducts as unknown as { data?: ApiProduct[] })?.data || [];
  }, [allProducts]);

  // Apide olmayan eksik verileri tamamlamak için mapliyoruz.
  // React Hook useEffect bağımlılık hatasını (exhaustive-deps) çözmek için useMemo kullanıyoruz.
  const product = React.useMemo(() => {
    let p: ApiProduct | undefined = (rawProduct as unknown as ApiProduct)?._id ? (rawProduct as unknown as ApiProduct) : (rawProduct as unknown as { data?: ApiProduct })?.data;
    if (!p) {
      p = allProductsList.find((item: ApiProduct) => item._id === productId || item.id === productId);
    }
    if (!p) return null;
    return {
      ...p,
      id: p._id || p.id,
      rating: typeof p.rating === 'number' ? { rate: p.rating, count: 120 } : { rate: p.rating?.rate || 0, count: p.rating?.count || 0 },
      originalPrice: p.oldPrice ? parseFloat(p.oldPrice.toString()) : (p.price || 0) * 1.25,
      discountPercent: p.oldPrice && p.price ? Math.round(((parseFloat(p.oldPrice.toString()) - p.price) / parseFloat(p.oldPrice.toString())) * 100) : 20,
      images: [
        p.image || "https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80"
      ],
      colors: [{ name: 'Black', hex: '#000000' }, { name: 'Gray', hex: '#808080' }],
      sizes: p.size?.length ? p.size : ["Small", "Medium", "Large", "X-Large"],
      reviews: 120
    };
  }, [rawProduct, allProductsList, productId]);

  // --- STATE YÖNETİMİ ---
  const [mainImage, setMainImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setSelectedColor(product.colors[0].name);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
    }
  }, [product]);

  const handleQuantity = (type: 'inc' | 'dec') => {
    if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
    if (type === 'inc') setQuantity(prev => prev + 1);
  };

  if (isLoading) return <div className="py-32 text-center text-2xl font-bold">Loading Product...</div>;
  if (isError || !product) return <div className="py-32 text-center text-xl text-red-500">Product not found!</div>;

  return (
    <div className="bg-white w-full">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap text-black/60 text-sm mb-6 md:mb-10 gap-2">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <Link href="/category" className="hover:text-black">Shop</Link>
        {product.category && (
          <>
            <span>&gt;</span>
            <Link href="/category" className="hover:text-black capitalize">{product.category}</Link>
          </>
        )}
        <span>&gt;</span>
        <span className="text-black font-medium truncate max-w-[150px] md:max-w-[300px]">{product.title}</span>
      </nav>

      {/* 1. Üst Kısım: Görseller ve Satın Alma Paneli */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* SOL: GÖRSEL GALERİSİ */}
        <div className="flex flex-col-reverse md:flex-row gap-4 lg:w-1/2">
          {/* Thumbnail Listesi */}
          <div className="flex md:flex-col gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden">
            {product.images.map((img: string, idx: number) => (
              <div 
                key={idx}
                onClick={() => setMainImage(img)}
                className={`relative shrink-0 w-24 md:w-36 aspect-square rounded-[20px] overflow-hidden bg-[#F0EEED] cursor-pointer border-2 transition-all duration-300 ${mainImage === img ? 'border-black' : 'border-transparent'}`}
              >
                <Image src={img || "https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop"} alt="thumbnail" fill className="object-cover mix-blend-multiply" sizes="150px" />
              </div>
            ))}
          </div>
          {/* Ana Büyük Görsel */}
          <div className="relative flex-1 aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden">
            <Image src={mainImage || "https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop"} alt={product.title || "Product"} fill className="object-cover mix-blend-multiply" priority sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </div>

        {/* SAĞ: ÜRÜN BİLGİLERİ */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-3xl md:text-[40px] font-bold tracking-normal leading-none uppercase text-black">
              {product.title || "Product"}
          </h1>
          
          <div className="flex items-center gap-2">
            <div className="flex text-[#FFC633]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < Math.round(product.rating?.rate || 0) ? "fill-current" : "fill-gray-200 text-gray-200"} />
              ))}
            </div>
            <span className="text-black/60 text-sm font-medium">{product.rating?.rate}/5</span>
          </div>

          <div className="flex items-center gap-4 text-3xl font-bold text-black">
            <span>${product.price?.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-black/30 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="bg-red-100 text-red-500 text-base px-4 py-1.5 rounded-full">
                  -{product.discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-black/60 font-medium pb-6 border-b border-black/10 leading-relaxed">
            {product.description}
          </p>

          {/* Renk Seçimi */}
          <div className="space-y-4">
            <h3 className="text-black font-medium">Select Colors</h3>
            <div className="flex gap-4">
              {product.colors.map((color: { name: string, hex: string }) => (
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

          {/* Boyut Seçimi */}
          <div className="space-y-4 pt-4 border-t border-black/10">
            <h3 className="text-black font-medium">Choose Size</h3>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0F0F0] text-black/60 hover:bg-gray-200'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Miktar ve Sepet */}
          <div className="flex items-center gap-4 pt-6 border-t border-black/10">
            <div className="flex items-center justify-between md:justify-center gap-4 md:gap-6 bg-[#F0F0F0] px-6 h-14 rounded-full text-black shrink-0">
              <button onClick={() => handleQuantity('dec')} className="hover:text-black/60 transition-colors"><Minus size={20} /></button>
              <span className="font-medium w-5 md:w-6 text-center">{quantity}</span>
              <button onClick={() => handleQuantity('inc')} className="hover:text-black/60 transition-colors"><Plus size={20} /></button>
            </div>
            <button 
              onClick={() => addToCart({
                ...product,
                image: mainImage,
                selectedColor,
                selectedSize
              }, quantity)}
              className="bg-black text-white rounded-full font-bold text-lg flex-1 h-14 hover:bg-black/80 transition-colors flex items-center justify-center"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* 2. SEKME YAPISI (TABS) */}
      <div className="mt-16 md:mt-24">
        <div className="flex border-b border-black/10 justify-between md:justify-start">
          {["Product Details", "Rating & Reviews", "FAQs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 md:flex-none md:w-1/3 pb-4 text-sm md:text-xl font-medium transition-all ${activeTab === tab ? 'border-b-2 border-black text-black' : 'text-black/60 hover:text-black'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 3. YORUMLAR İÇERİĞİ */}
        {activeTab === "Rating & Reviews" && (
          <div className="py-8 md:py-10 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-2xl font-black flex items-center gap-2 text-black">
                All Reviews <span className="text-sm font-normal text-black/60">({product.reviews})</span>
              </h2>
              
              {/* Yorum Kontrolleri (Review Controls) */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 md:gap-4 justify-start md:justify-end w-full md:w-auto mt-2 md:mt-0">
                <button className="w-12 h-12 flex items-center justify-center bg-[#F0F0F0] rounded-full text-black hover:bg-gray-200 transition-colors shrink-0">
                  <Settings2 size={20} />
                </button>
                <button className="px-5 h-12 bg-[#F0F0F0] rounded-full font-medium flex items-center justify-center gap-2 text-black hover:bg-gray-200 transition-colors text-sm md:text-base shrink-0">
                  Latest <ChevronDown size={18} />
                </button>
                <button className="px-8 h-12 bg-black text-white rounded-full font-medium hover:bg-black/80 transition-colors text-sm md:text-base flex-1 sm:flex-none whitespace-nowrap">
                  Write a Review
                </button>
              </div>
            </div>

            {/* Yorum Kartları Grid */}
            <div className="grid md:grid-cols-2 gap-5 md:gap-6">
              {REVIEWS.map((review) => (
                <div key={review.id} className="p-6 md:p-8 border border-black/10 rounded-[20px] space-y-4 bg-white">
                  <div className="flex text-[#FFC633]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} className={i < review.rating ? "fill-current" : "fill-gray-200 text-gray-200"} />)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-normal text-lg md:text-xl text-black">{review.name}</span>
                    <CheckCircle2 size={20} className="text-white fill-[#01AB31]" />
                  </div>
                  <p className="text-black/60 font-medium leading-relaxed">
                    &quot;{review.text}&quot;
                  </p>
                  <p className="text-black/60 text-sm font-medium mt-4">Posted on {review.date}</p>
                </div>
              ))}
            </div>
            <div className="text-center pt-4">
              <button className="px-10 py-4 border border-black/10 rounded-full font-medium text-black hover:bg-gray-50 transition-all">Load More Reviews</button>
            </div>
          </div>
        )}
      </div>

      {/* 4. YOU MIGHT ALSO LIKE */}
      <section className="mt-10 md:mt-16 pb-10">
          <h2 className="text-3xl md:text-[40px] font-black uppercase text-center mb-8 md:mb-12 text-black tracking-tighter">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {allProductsList.slice(0, 4).map((p: ApiProduct) => {
            const mappedId = p._id || p.id;
            const mappedRating = typeof p.rating === 'number' ? p.rating : p.rating?.rate || 0;
            const originalPrice = p.oldPrice ? parseFloat(p.oldPrice.toString()) : (p.price || 0) * 1.25;
            const discountPercent = p.oldPrice && p.price ? Math.round(((parseFloat(p.oldPrice.toString()) - (p.price || 0)) / parseFloat(p.oldPrice.toString())) * 100) : 20;
            
            return (
            <Link href={`/product/${mappedId}`} key={mappedId} className="group flex flex-col transition-all duration-200">
              <div className="relative aspect-[1/1.1] bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-4 md:p-6">
                <Image 
                  src={p.image || "https://images.unsplash.com/photo-1560343090-f0409e927eb1?q=80&w=400&auto=format&fit=crop"} 
                  alt={p.title || "Product"} 
                  width={400}
                  height={400}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <h3 className="font-normal text-[16px] leading-[19px] capitalize text-black line-clamp-1 mb-1 md:mb-2">{p.title || "Product"}</h3>
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex text-[#FFC633]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < Math.round(mappedRating) ? "fill-[#FFC633] text-[#FFC633]" : "fill-gray-200 text-gray-200"}`} />
                  ))}
                </div>
                <span className="text-xs md:text-sm text-black/50 font-normal">{mappedRating}/5</span>
              </div>
              <div className="flex items-center gap-3 mt-auto">
                <span className="text-lg md:text-xl font-normal text-black">${p.price?.toFixed(2)}</span>
                {originalPrice && (
                  <>
                    <span className="text-lg md:text-xl font-normal text-black/40 line-through">${originalPrice.toFixed(2)}</span>
                    <span className="bg-red-100/80 text-red-500 rounded-full px-3 py-1 text-[10px] md:text-xs font-normal">
                      -{discountPercent}%
                    </span>
                  </>
                )}
              </div>
            </Link>
          )})}
        </div>
      </section>
      </main>
    </div>
  );
}