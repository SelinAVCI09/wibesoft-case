'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, Check, Plus, Minus, Settings2, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/app/useCartStore';

// Ana sayfadaki ürünlerin detaylandırılmış versiyonu (Aynı fotoğraflar)
const PRODUCTS = [
  {
    id: 1,
    title: "Classic Everyday Backpack",
    price: 109.95,
    originalPrice: 130.00,
    discountPercent: 15,
    description: "A perfect pack for everyday use and outdoor walks. Designed to fit all your daily essentials comfortably.",
    rating: 3.9,
    reviews: 120,
    images: [
      "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80"
    ],
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Gray', hex: '#808080' }],
    sizes: ["One Size"]
  },
  {
    id: 2,
    title: "Mens Casual Slim Fit T-Shirt",
    price: 120,
    originalPrice: 150,
    discountPercent: 20,
    description: "Slim-fitting style, lightweight & soft fabric for everyday wear. A wardrobe essential for a clean and casual look.",
    rating: 4.1,
    reviews: 259,
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1000&q=80"
    ],
    colors: [{ name: 'Olive', hex: '#4F4631' }, { name: 'Forest', hex: '#314F4A' }, { name: 'Navy', hex: '#31344F' }],
    sizes: ["Small", "Medium", "Large", "X-Large"]
  },
  {
    id: 3,
    title: "Mens Premium Cotton Jacket",
    price: 55.99,
    originalPrice: 80.00,
    discountPercent: 30,
    description: "Great outerwear jacket for Spring, Autumn, and Winter. Combines durability with a modern, stylish fit.",
    rating: 4.7,
    reviews: 500,
    images: [
      "https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=80"
    ],
    colors: [{ name: 'Brown', hex: '#8B4513' }, { name: 'Black', hex: '#000000' }],
    sizes: ["Medium", "Large", "X-Large", "XXL"]
  },
  {
    id: 4,
    title: "Mens Casual Slim Fit Top",
    price: 15.99,
    originalPrice: 19.99,
    discountPercent: 20,
    description: "Comfortable and casual slim fit top for men. Perfect for layering or wearing on its own.",
    rating: 2.1,
    reviews: 430,
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?auto=format&fit=crop&w=1000&q=80"
    ],
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Blue', hex: '#0000FF' }, { name: 'Black', hex: '#000000'}],
    sizes: ["Small", "Medium", "Large"]
  }
];

// Yorumlar Datası
const REVIEWS = [
  { id: 1, name: "Samantha D.", date: "August 14, 2023", text: "I absolutely love this! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to.", rating: 5 },
  { id: 2, name: "Alex M.", date: "August 15, 2023", text: "Exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this definitely gets a thumbs up from me.", rating: 5 },
  { id: 3, name: "Ethan R.", date: "August 16, 2023", text: "This is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect.", rating: 4 },
  { id: 4, name: "Olivia P.", date: "August 17, 2023", text: "As a UI/UX enthusiast, I value simplicity and functionality. This not only represents those principles but also feels great to wear.", rating: 5 },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params?.id) || 1;
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  // --- STATE YÖNETİMİ ---
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const [prevProductId, setPrevProductId] = useState(product.id);
  
  const addToCart = useCartStore((state) => state.addToCart);

  // Eğer başka bir ürüne geçilirse state'leri sıfırlayalım
  if (product.id !== prevProductId) {
    setPrevProductId(product.id);
    setMainImage(product.images[0]);
    setSelectedColor(product.colors[0].name);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }

  const handleQuantity = (type: 'inc' | 'dec') => {
    if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
    if (type === 'inc') setQuantity(prev => prev + 1);
  };

  return (
    <div className="bg-white w-full">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap text-black/60 text-sm mb-6 md:mb-10 gap-2">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <Link href="#" className="hover:text-black">Shop</Link>
        <span>&gt;</span>
        <Link href="#" className="hover:text-black">Men</Link>
        <span>&gt;</span>
        <span className="text-black font-medium">T-shirts</span>
      </nav>

      {/* 1. Üst Kısım: Görseller ve Satın Alma Paneli */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* SOL: GÖRSEL GALERİSİ */}
        <div className="flex flex-col-reverse md:flex-row gap-4 lg:w-1/2">
          {/* Thumbnail Listesi */}
          <div className="flex md:flex-col gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden">
            {product.images.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setMainImage(img)}
                className={`relative shrink-0 w-24 h-24 md:w-36 md:h-[150px] rounded-[20px] overflow-hidden bg-[#F0EEED] cursor-pointer border-2 transition-all duration-300 ${mainImage === img ? 'border-black' : 'border-transparent'}`}
              >
                <Image src={img} alt="thumbnail" fill className="object-cover mix-blend-multiply" sizes="150px" />
              </div>
            ))}
          </div>
          {/* Ana Büyük Görsel */}
          <div className="relative flex-1 h-[350px] md:h-[500px] lg:h-[600px] bg-[#F0EEED] rounded-[20px] overflow-hidden">
            <Image src={mainImage} alt={product.title} fill className="object-cover mix-blend-multiply" priority sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </div>

        {/* SAĞ: ÜRÜN BİLGİLERİ */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-3xl md:text-[40px] font-black tracking-tighter leading-tight uppercase text-black">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-2">
            <div className="flex text-[#FFC633]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < Math.round(product.rating) ? "fill-current" : "fill-gray-200 text-gray-200"} />
              ))}
            </div>
            <span className="text-black/60 text-sm font-medium">{product.rating}/5</span>
          </div>

          <div className="flex items-center gap-4 text-3xl font-bold">
            <span>${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-black/30 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="bg-red-100 text-red-500 text-base px-4 py-1.5 rounded-full">
                  -{product.discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-black/60 pb-6 border-b border-black/10 leading-relaxed">
            {product.description}
          </p>

          {/* Renk Seçimi */}
          <div className="space-y-4">
            <h3 className="text-black font-medium">Select Colors</h3>
            <div className="flex gap-4">
              {product.colors.map((color) => (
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
              {product.sizes.map((size) => (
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
          <div className="flex gap-4 pt-6 border-t border-black/10">
            <div className="flex items-center gap-6 bg-[#F0F0F0] px-6 py-3.5 rounded-full">
              <button onClick={() => handleQuantity('dec')} className="hover:text-black/60"><Minus size={20} /></button>
              <span className="font-bold w-4 text-center">{quantity}</span>
              <button onClick={() => handleQuantity('inc')} className="hover:text-black/60"><Plus size={20} /></button>
            </div>
            <button 
              onClick={() => addToCart({
                ...product,
                image: mainImage,
                selectedColor,
                selectedSize
              }, quantity)}
              className="flex-1 bg-black text-white rounded-full font-medium hover:bg-black/80 transition-all text-sm md:text-base"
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
              <h2 className="text-2xl font-bold flex items-center gap-2 text-black">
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
                    <span className="font-bold text-lg md:text-xl text-black">{review.name}</span>
                    <CheckCircle2 size={20} className="text-white fill-green-500" />
                  </div>
                  <p className="text-black/60 leading-relaxed">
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
      <section className="mt-16 md:mt-24 pb-10">
        <h2 className="text-3xl md:text-[40px] font-black uppercase text-center mb-8 md:mb-12 text-black tracking-tighter">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.map((p) => (
            <Link href={`/product/${p.id}`} key={p.id} className="group flex flex-col transition-all duration-200">
              <div className="relative aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden flex justify-center items-center mb-4 p-4 md:p-6">
                <Image 
                  src={p.images[0]} 
                  alt={p.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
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
                <span className="text-xs md:text-sm text-black/60 font-medium ml-1">{p.rating}/5</span>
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
      </section>
      </main>
    </div>
  );
}