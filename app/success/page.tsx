"use client";

import Image from "next/image";
import ThemeToggle from "../../components/ui/ThemeToggle";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useBagStore } from "../../store/bag-store";
import { useOrderStore } from "../../store/order-store";
import { formatMoney } from "../../lib/pricing";
import styles from "./success.module.css";
import StoreFooter from "../../components/layout/StoreFooter";

export default function SuccessPage() {
  const order = useOrderStore((state) => state.order);
  const clearBag = useBagStore((state) => state.clearBag);
  const clearOrder = useOrderStore((state) => state.clearOrder);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { void Promise.all([useOrderStore.persist.rehydrate(), useBagStore.persist.rehydrate()]).then(() => setHydrated(true)); }, []);

  if (!hydrated) return <main className={styles.page} aria-busy="true" />;
  if (!order) return <main className={styles.page}><header className={styles.header}><Link href="/" className={styles.logo}>BAGGATE</Link><ThemeToggle /></header><section className={styles.empty}><h1>No recent order found</h1><Link href="/#collection">Continue shopping</Link></section><StoreFooter /></main>;

  const continueShopping = () => { clearBag(); clearOrder(); };
  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.logo}>BAGGATE</Link><span>ORDER CONFIRMED</span><ThemeToggle /></header>
    <section className={styles.confirmation}>
      <div className={styles.check} aria-hidden="true">✓</div><p className={styles.eyebrow}>THAT’S A WRAP</p><h1>Your order is in.</h1><p className={styles.thanks}>Thanks for giving your next favorite fit a home.</p>
      <div className={styles.orderMeta}><p><span>Order ID</span><strong>{order.id}</strong></p><p><span>Amount {order.paymentMethod === "Cash on delivery" ? "due" : "paid"}</span><strong>{formatMoney(order.amountPaise)}</strong></p><p><span>Payment</span><strong>{order.paymentMethod}</strong></p><p><span>Placed</span><strong>{new Date(order.placedAt).toLocaleString("en-IN", { dateStyle:"medium", timeStyle:"short" })}</strong></p></div>
      <div className={styles.delivery}><span>ESTIMATED DELIVERY</span><strong>{new Date(order.deliveryEstimate).toLocaleDateString("en-IN", { dateStyle:"long" })}</strong><small>{order.address}</small></div>
      <div className={styles.purchased}><h2>In your order</h2>{order.items.map((item)=><article className={styles.item} key={`${item.productId}-${item.size}-${item.color}`}><div className={styles.photo}>{item.image&&<Image src={item.image} alt={item.name} fill sizes="72px"/>}</div><div><strong>{item.name}</strong><small>{item.color} · {item.size} · Qty {item.quantity}</small></div><b>{formatMoney(item.pricePaise*item.quantity)}</b></article>)}</div>
      <Link href="/#collection" className={styles.continue} onClick={continueShopping}>CONTINUE SHOPPING ↗</Link>
    </section>
    <StoreFooter />
  </main>;
}
