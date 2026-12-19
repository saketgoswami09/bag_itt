import { coupons } from "../data/coupons";
import type { BagItem } from "../store/bag-store";

export function getOrderTotals(items: BagItem[], couponCode: string | null) {
  const subtotal = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
  const mrp = items.reduce((sum, item) => sum + (item.mrpPaise ?? item.pricePaise) * item.quantity, 0);
  const applied = coupons.find((coupon) => coupon.code === couponCode);
  const valid = !!applied && items.length > 0 && subtotal >= applied.minimumPaise && applied.expiry >= new Date().toISOString().slice(0, 10);
  const couponDiscount = valid && applied.kind !== "delivery"
    ? Math.min(applied.kind === "flat" ? applied.value : Math.floor(subtotal * applied.value / 100), applied.capPaise ?? subtotal, subtotal)
    : 0;
  const delivery = subtotal > 99900 || (valid && applied.kind === "delivery") ? 0 : items.length ? 4900 : 0;
  return { subtotal, mrp, productDiscount: Math.max(0, mrp - subtotal), couponDiscount, delivery, total: Math.max(0, subtotal - couponDiscount + delivery), applied, couponValid: valid };
}

export const formatMoney = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
