import { create } from 'zustand';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (product) => set((state) => {
    const existing = state.items.find(item => item.id === product.id);
    if (existing) return { items: state.items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) };
    return { items: [...state.items, { ...product, quantity: 1 }] };
  }),
  removeFromCart: (id) => set((state) => ({ items: state.items.filter(item => item.id !== id) })),
  updateQuantity: (id, quantity) => set((state) => ({ items: quantity > 0 ? state.items.map(item => item.id === id ? { ...item, quantity } : item) : state.items.filter(item => item.id !== id) })),
  clearCart: () => set({ items: [] }),
}));