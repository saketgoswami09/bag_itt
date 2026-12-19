"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useBagStore } from "../../store/bag-store";
import styles from "./bag.module.css";
import { coupons } from "../../data/coupons";
import StoreFooter from "../../components/layout/StoreFooter";

const money = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function BagPage() {
  const items = useBagStore((state) => state.items);
  const remove = useBagStore((state) => state.removeItem);
  const setQuantity = useBagStore((state) => state.setQuantity);
  const updateVariant = useBagStore((state) => state.updateVariant);
  const appliedCoupon = useBagStore((state) => state.appliedCoupon);
  const setCoupon = useBagStore((state) => state.setCoupon);
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponMounted, setCouponMounted] = useState(false);
  const [copied, setCopied] = useState("");
  const couponPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => { void useBagStore.persist.rehydrate(); }, []);

  useEffect(() => {
    const panel = couponPanelRef.current;
    if (!panel) return;
    if (couponOpen) {
      gsap.fromTo(panel, { autoAlpha: 0, y: -12, height: 0 }, { autoAlpha: 1, y: 0, height: "auto", duration: 0.45, ease: "power2.out", clearProps: "height" });
    } else if (couponMounted) {
      gsap.to(panel, { autoAlpha: 0, y: -8, height: 0, duration: 0.28, ease: "power2.in", onComplete: () => setCouponMounted(false) });
    }
  }, [couponOpen, couponMounted]);

  const subtotal = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
  const totalMrp = items.reduce((sum, item) => sum + (item.mrpPaise ?? item.pricePaise) * item.quantity, 0);
  const productDiscount = Math.max(0, totalMrp - subtotal);
  const chosenCoupon = coupons.find((coupon) => coupon.code === appliedCoupon);
  const couponValid = chosenCoupon && subtotal >= chosenCoupon.minimumPaise && chosenCoupon.expiry >= new Date().toISOString().slice(0, 10);
  const couponDiscount = couponValid && chosenCoupon.kind !== "delivery" ? Math.min(chosenCoupon.kind === "flat" ? chosenCoupon.value : Math.floor(subtotal * chosenCoupon.value / 100), chosenCoupon.capPaise ?? subtotal, subtotal) : 0;
  const delivery = subtotal > 99900 || chosenCoupon?.kind === "delivery" && couponValid ? 0 : items.length ? 4900 : 0;
  const total = Math.max(0, subtotal - couponDiscount + delivery);

  return <main className={styles.page}>
    <div className={styles.promo}>BIG FITS. SMALLER PRICES.</div>
    <header className={styles.header}><Link href="/" className={styles.logo}>BAGGATE</Link><Link href="/" className={styles.back}>← Continue shopping</Link><Link href="/bag" className={styles.bagActive}>BAG ({items.reduce((n, item) => n + item.quantity, 0)})</Link></header>
    <h1>Your bag <span>({items.reduce((n, item) => n + item.quantity, 0)} items)</span></h1>
    {!items.length ? <section className={styles.empty}><p>Your bag is waiting for something good.</p><Link href="/#collection">Explore the collection</Link></section> : <div className={styles.layout}>
      <section className={styles.items} aria-label="Bag items">
        {items.map((item) => <article className={styles.item} key={`${item.productId}-${item.size}-${item.color}`}>
          <div className={styles.photo}>{item.image ? <Image src={item.image} alt={item.name} fill sizes="120px" /> : <span>{item.name}</span>}</div>
          <div className={styles.info}><h2>{item.name}</h2><p>Size <select aria-label={`Size for ${item.name}`} value={item.size} onChange={(e) => updateVariant(item.productId,item.size,item.color,e.target.value,item.color)}>{["XS","S","M","L","XL"].map(v=><option key={v}>{v}</option>)}</select></p><p>Color <select aria-label={`Color for ${item.name}`} value={item.color} onChange={(e) => updateVariant(item.productId,item.size,item.color,item.size,e.target.value)}>{["Black","Ecru","Blue"].map(v=><option key={v}>{v}</option>)}</select></p><div className={styles.controls}><div className={styles.stepper}><button onClick={()=>setQuantity(item.productId,item.size,item.color,item.quantity-1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={()=>setQuantity(item.productId,item.size,item.color,item.quantity+1)} aria-label="Increase quantity">+</button></div><button className={styles.remove} onClick={()=>remove(item.productId,item.size,item.color)}>Remove</button></div></div>
          <strong>{money(item.pricePaise * item.quantity)}</strong>
        </article>)}
      </section>
      <aside className={styles.summary}><h2>Price details</h2><p><span>Total MRP</span><span>{money(totalMrp)}</span></p><p><span>Discount</span><span>− {money(productDiscount)}</span></p><p><span>Coupon discount</span><span>− {money(couponDiscount)}</span></p><p><span>Delivery fee</span><span>{delivery ? money(delivery) : "FREE"}</span></p>{subtotal <= 99900 && delivery > 0 && <div className={styles.deliveryHint}><span>Add {money(100000-subtotal)} more for free delivery</span><div className={styles.progress}><i style={{width:`${Math.min(100, subtotal / 100000 * 100)}%`}} /></div></div>}
        {appliedCoupon && <div className={styles.applied}><span>Applied: <b>{appliedCoupon}</b>{!couponValid && <small>Minimum order not met or offer expired</small>}</span><button onClick={()=>setCoupon(null)}>Remove</button></div>}
        <div className={styles.couponArea}>
          <button className={styles.coupon} aria-expanded={couponOpen} onClick={()=>{if(!couponOpen)setCouponMounted(true);setCouponOpen((open)=>!open);}}>＋ {couponOpen ? "Hide coupons" : "View available coupons"}</button>
          <Link href="/coupons" className={styles.allCoupons}>Browse all coupons →</Link>
          {couponMounted && <div className={styles.couponList} ref={couponPanelRef}>{coupons.map((coupon)=>{const eligible=subtotal>=coupon.minimumPaise && coupon.expiry>=new Date().toISOString().slice(0,10);return <article className={styles.couponCard} key={coupon.code}><button className={styles.code} onClick={()=>{void navigator.clipboard?.writeText(coupon.code);setCopied(coupon.code);}}>{copied===coupon.code?"COPIED ✓":coupon.code}</button><div><b>{coupon.title}</b><small>{coupon.description}</small><small>Expires {new Date(`${coupon.expiry}T00:00:00`).toLocaleDateString("en-IN")}{!eligible?` · Add ${money(Math.max(0,coupon.minimumPaise-subtotal))} more`:""}</small></div><button disabled={!eligible} onClick={()=>{setCoupon(coupon.code);setCouponOpen(false);}}>APPLY</button></article>})}</div>}
        </div>
        <p className={styles.payable}><span>Amount payable</span><strong>{money(total)}</strong></p><Link href="/checkout" className={styles.checkout}>CONTINUE TO CHECKOUT <span>↗</span></Link></aside>
    </div>}
    <StoreFooter />
  </main>;
}
