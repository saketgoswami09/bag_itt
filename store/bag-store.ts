import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type BagItem = { productId: string; name: string; pricePaise: number; mrpPaise?: number; image?: string; size: string; color: string; quantity: number };

type BagState = {
  items: BagItem[];
  appliedCoupon: string | null;
  addItem: (item: Omit<BagItem, "quantity">) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  setQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  updateVariant: (productId: string, size: string, color: string, nextSize: string, nextColor: string) => void;
  setCoupon: (code: string | null) => void;
  clearBag: () => void;
  getItemCount: () => number;
};

export const useBagStore = create<BagState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,
      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === newItem.productId && item.size === newItem.size && item.color === newItem.color);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === newItem.productId && item.size === newItem.size && item.color === newItem.color
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }
          return { items: [...state.items, { ...newItem, quantity: 1 }] };
        }),
      removeItem: (productId, size, color) => set((state) => ({ items: state.items.filter((item) => !(item.productId === productId && item.size === size && item.color === color)) })),
      setQuantity: (productId, size, color, quantity) => set((state) => ({ items: quantity <= 0 ? state.items : state.items.map((item) => item.productId === productId && item.size === size && item.color === color ? { ...item, quantity } : item) })),
      updateVariant: (productId, size, color, nextSize, nextColor) => set((state) => {
        const source = state.items.find((item) => item.productId === productId && item.size === size && item.color === color);
        if (!source) return state;
        const target = state.items.find((item) => item.productId === productId && item.size === nextSize && item.color === nextColor);
        return { items: target ? state.items.filter((item) => item !== source).map((item) => item === target ? { ...item, quantity: item.quantity + source.quantity } : item) : state.items.map((item) => item === source ? { ...item, size: nextSize, color: nextColor } : item) };
      }),
      setCoupon: (code) => set({ appliedCoupon: code }),
      clearBag: () => set({ items: [], appliedCoupon: null }),
      getItemCount: () => get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    {
      name: "baggate-bag",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
