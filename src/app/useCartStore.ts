import { create } from 'zustand';
import { Product } from '../../openapi/requests'; 

export type { Product };

export interface CartItem extends Product {
  quantity: number;
  cartId?: string;
  selectedColor?: string;
  selectedSize?: string;
  image?: string;
  title?: string;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity' | 'cartId'>, quantity?: number) => void;
  removeFromCart: (productId: number | string) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (product, qty = 1) =>
    set((state) => {
      const cartId = `${product.id}-${product.selectedColor || ''}-${product.selectedSize || ''}`;
      const existingItem = state.items.find((item) => (item.cartId || item.id) === cartId);
      
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            (item.cartId || item.id) === cartId
              ? { ...item, quantity: item.quantity + qty }
              : item
          ),
        };
      }
      return { items: [...state.items, { ...product, quantity: qty, cartId }] };
    }),
  removeFromCart: (cartIdOrId) =>
    set((state) => ({
      items: state.items.filter((item) => (item.cartId || item.id) !== cartIdOrId),
    })),
  updateQuantity: (cartIdOrId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        (item.cartId || item.id) === cartIdOrId ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    })),
  clearCart: () => set({ items: [] }),
}));