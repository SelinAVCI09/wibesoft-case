'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '@/app/useCartStore';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity } = useCartStore();

  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = () => {
    if (promoCode.trim().toLowerCase() === 'wibesoft') {
      setIsPromoApplied(true);
      setPromoError('');
    } else {
      setIsPromoApplied(false);
      setPromoError('Invalid promo code');
    }
  };

  // --- DİNAMİK HESAPLAMALAR ---
  const subtotal = items.reduce((acc, item) => acc + ((item.price || 0) * item.quantity), 0);
  const baseDiscount = subtotal * 0.20; // %20 İndirim
  const extraDiscount = isPromoApplied ? subtotal * 0.05 : 0; // %5 Ek İndirim
  const totalDiscount = baseDiscount + extraDiscount;
  const deliveryFee = items.length > 0 ? 15 : 0; // Sepette ürün varsa 15$, yoksa 0$
  const total = subtotal - totalDiscount + deliveryFee;

  return (
    <div className="bg-white w-full text-black">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center text-black/60 text-sm mb-6 md:mb-10 gap-2">
          <Link href="/" className="hover:text-black">Home</Link>
          <span>&gt;</span>
          <span className="text-black font-medium">Cart</span>
        </nav>

        <h1 className="text-3xl md:text-[40px] font-black uppercase mb-6 md:mb-10 tracking-tighter text-black">
          Your Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* SOL TARAF: Sepet İçeriği */}
          <div className="w-full lg:w-[60%] flex flex-col gap-4 md:gap-6 border border-black/10 rounded-[20px] p-4 md:p-6">
            {items.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-black/60 text-lg mb-4">Your cart is empty.</p>
                <Link href="/category" className="bg-black text-white px-8 py-3 rounded-full font-medium inline-block hover:bg-black/80 transition-colors">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className={`flex gap-4 md:gap-6 ${idx !== items.length - 1 ? 'border-b border-black/10 pb-4 md:pb-6' : ''}`}>
                  {/* Ürün Görseli */}
                  <Link href={`/product/${item.id}`} className="shrink-0 block">
                    <div className="relative w-24 h-24 md:w-32 md:h-32 bg-[#F0EEED] rounded-[16px] overflow-hidden hover:opacity-80 transition-opacity">
                      <Image src={item.image || ''} alt={item.title || 'Product'} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover mix-blend-multiply" />
                    </div>
                  </Link>
                  
                  {/* Ürün Detayları */}
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link href={`/product/${item.id}`}>
                          <h3 className="font-bold text-base md:text-xl line-clamp-1 text-black hover:underline cursor-pointer">{item.title}</h3>
                        </Link>
                        <p className="text-sm md:text-base text-black/60 mt-1">Size: <span className="text-black/60 font-medium">{item.selectedSize || 'M'}</span></p>
                        <p className="text-sm md:text-base text-black/60">Color: <span className="text-black/60 font-medium capitalize">{item.selectedColor || 'Black'}</span></p>
                      </div>
                      <button onClick={() => removeFromCart(item.cartId || item.id || 0)} className="text-red-500 hover:text-red-700 p-1 transition-colors">
                        <Trash2 size={22} />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-bold text-xl md:text-2xl text-black">${(item.price || 0).toFixed(2)}</span>
                      <div className="flex items-center gap-4 bg-[#F0F0F0] px-4 py-2 rounded-full">
                        <button onClick={() => updateQuantity(item.cartId || item.id || 0, item.quantity - 1)} className="hover:text-black/60 transition-colors"><Minus size={18} /></button>
                        <span className="font-bold w-4 text-center text-sm text-black">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId || item.id || 0, item.quantity + 1)} className="hover:text-black/60 transition-colors"><Plus size={18} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* SAĞ TARAF: Sipariş Özeti (Order Summary) */}
          <div className="w-full lg:w-[40%] border border-black/10 rounded-[20px] p-6 md:p-8 sticky top-24">
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-black">Order Summary</h2>
            
            <div className="space-y-5 border-b border-black/10 pb-6 mb-6">
              <div className="flex justify-between items-center text-black/60 text-base md:text-lg">
                <span>Subtotal</span>
                <span className="font-bold text-black">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-black/60 text-base md:text-lg">
                <span>Discount <span className="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded-full ml-1">-20%</span></span>
                <span className="font-bold text-red-500">-${baseDiscount.toFixed(2)}</span>
              </div>
              {isPromoApplied && (
                <div className="flex justify-between items-center text-black/60 text-base md:text-lg">
                  <span>Promo <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full ml-1">-5%</span></span>
                  <span className="font-bold text-green-600">-${extraDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-black/60 text-base md:text-lg">
                <span>Delivery Fee</span>
                <span className="font-bold text-black">${deliveryFee.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg md:text-xl font-bold text-black">Total</span>
              <span className="text-2xl md:text-[32px] font-bold text-black">${total.toFixed(2)}</span>
            </div>

            <div className="mb-6">
              <div className="flex gap-3">
                <div className="flex items-center gap-3 bg-[#F0F0F0] px-4 py-3 rounded-full flex-1">
                  <Tag className="w-5 h-5 text-black/40" />
                  <input 
                    type="text" 
                    placeholder="Add promo code" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="bg-transparent outline-none w-full text-black placeholder:text-black/40 text-sm md:text-base" 
                  />
                </div>
                <button onClick={handleApplyPromo} className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-black/80 transition-colors">Apply</button>
              </div>
              {promoError && <p className="text-red-500 text-sm mt-2 ml-4">{promoError}</p>}
              {isPromoApplied && <p className="text-green-600 text-sm mt-2 ml-4">Promo code applied successfully!</p>}
            </div>

            <button className="w-full bg-black text-white py-4 md:py-5 rounded-full font-medium flex items-center justify-center gap-3 hover:bg-black/80 transition-colors text-base md:text-lg shadow-lg shadow-black/10">Go to Checkout <ArrowRight size={20} /></button>
          </div>
        </div>
      </main>
    </div>
  );
}