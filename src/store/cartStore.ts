import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '../data/types';
import { getProductById } from '../data/products';

type CartStore = {
  items: CartItem[];
  isDrawerOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: number, color: string) => void;
  updateQuantity: (productId: string, size: number, color: string, quantity: number) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  itemCount: () => number;
  subtotal: () => number;
};

const key = (item: CartItem) => `${item.productId}-${item.size}-${item.color}`;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,

      addItem: (incoming) => {
        set((state) => {
          const incomingKey = key(incoming);
          const existing = state.items.find((i) => key(i) === incomingKey);
          if (existing) {
            return {
              items: state.items.map((i) =>
                key(i) === incomingKey
                  ? { ...i, quantity: i.quantity + incoming.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, incoming] };
        });
        get().openDrawer();
      },

      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (i) => key(i) !== key({ productId, size, color, quantity: 0 })
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId, size, color);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            key(i) === key({ productId, size, color, quantity: 0 })
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, item) => {
          const product = getProductById(item.productId);
          return sum + (product?.price ?? 0) * item.quantity;
        }, 0),
    }),
    {
      name: 'sole-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
