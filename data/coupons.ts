export type Coupon = { code: string; title: string; description: string; minimumPaise: number; expiry: string; kind: "percent" | "flat" | "delivery"; value: number; capPaise?: number };

export const coupons: Coupon[] = [
  { code: "BAGIT10", title: "10% off your order", description: "Save 10% on orders above ₹1,999, up to ₹500.", minimumPaise: 199900, expiry: "2027-12-31", kind: "percent", value: 10, capPaise: 50000 },
  { code: "DENIM300", title: "₹300 off denim favorites", description: "Flat ₹300 off orders above ₹2,499.", minimumPaise: 249900, expiry: "2027-06-30", kind: "flat", value: 30000 },
  { code: "FREESHIP", title: "Free delivery", description: "Delivery on us with any order.", minimumPaise: 0, expiry: "2027-12-31", kind: "delivery", value: 4900 },
  { code: "BAGIT500", title: "₹500 off your bag", description: "Flat ₹500 off orders above ₹3,999.", minimumPaise: 399900, expiry: "2027-08-31", kind: "flat", value: 50000 },
  { code: "WEEKEND15", title: "15% off this weekend", description: "Save 15% on orders above ₹2,999, up to ₹750.", minimumPaise: 299900, expiry: "2027-03-31", kind: "percent", value: 15, capPaise: 75000 },
];
