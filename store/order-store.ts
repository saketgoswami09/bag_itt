import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { BagItem } from "./bag-store";

export type OrderSnapshot = { id: string; amountPaise: number; paymentMethod: string; address: string; placedAt: string; items: BagItem[]; deliveryEstimate: string };
type OrderState = { order: OrderSnapshot | null; saveOrder: (order: OrderSnapshot) => void; clearOrder: () => void };

export const useOrderStore = create<OrderState>()(persist((set) => ({
  order: null,
  saveOrder: (order) => set({ order }),
  clearOrder: () => set({ order: null }),
}), { name: "baggate-last-order", storage: createJSONStorage(() => localStorage), skipHydration: true }));
