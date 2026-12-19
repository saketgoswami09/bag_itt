"use client";

import ThemeToggle from "../../components/ui/ThemeToggle";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { coupons, type Coupon } from "../../data/coupons";
import { useBagStore } from "../../store/bag-store";
import styles from "./coupons.module.css";
import StoreFooter from "../../components/layout/StoreFooter";

const money = (paise: number) => `₹${Math.ceil(paise / 100).toLocaleString("en-IN")}`;

export default function CouponsPage() {
  const router = useRouter();
  const items = useBagStore((state) => state.items);
  const appliedCoupon = useBagStore((state) => state.appliedCoupon);
  const setCoupon = useBagStore((state) => state.setCoupon);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    void useBagStore.persist.rehydrate().then(() => {
      setToday(new Date().toISOString().slice(0, 10));
      setHydrated(true);
    });
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
  const available = coupons.filter((coupon) => items.length > 0 && coupon.expiry >= today && subtotal >= coupon.minimumPaise);
  const unavailable = coupons.filter((coupon) => coupon.expiry < today || subtotal < coupon.minimumPaise || items.length === 0);

  const apply = (coupon: Coupon) => {
    if (!items.length) { setError("Add an item to your bag before applying a coupon."); return; }
    if (coupon.expiry < today) { setError(`${coupon.code} has expired.`); return; }
    if (subtotal < coupon.minimumPaise) { setError(`Add ${money(coupon.minimumPaise - subtotal)} more to use ${coupon.code}.`); return; }
    setCoupon(coupon.code);
    setError("");
    router.push("/bag");
  };

  const submitCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    const coupon = coupons.find((offer) => offer.code === normalized);
    if (!normalized) { setError("Enter a coupon code to continue."); return; }
    if (!coupon) { setError("That code isn’t valid. Check the code and try again."); return; }
    apply(coupon);
  };

  const offerCard = (coupon: Coupon, isAvailable: boolean) => <article className={styles.offer} key={coupon.code}>
    <div className={styles.offerTop}><button type="button" className={styles.code} onClick={() => { void navigator.clipboard?.writeText(coupon.code); setCode(coupon.code); }}>{coupon.code}</button><span>{coupon.kind === "delivery" ? "DELIVERY" : coupon.kind === "flat" ? "FLAT OFFER" : "PERCENT OFF"}</span></div>
    <h3>{coupon.title}</h3><p>{coupon.description}</p><small>Minimum order {money(coupon.minimumPaise)} · Expires {new Date(`${coupon.expiry}T00:00:00`).toLocaleDateString("en-IN")}</small>
    {!isAvailable && <p className={styles.reason}>{coupon.expiry < today ? "This coupon has expired." : `Add ${money(coupon.minimumPaise - subtotal)} more to unlock.`}</p>}
    <button className={styles.apply} disabled={!isAvailable || !hydrated} onClick={() => apply(coupon)}>{appliedCoupon === coupon.code ? "APPLIED · VIEW BAG" : isAvailable ? "APPLY COUPON →" : "NOT AVAILABLE"}</button>
  </article>;

  return <main className={styles.page}>
    <div className={styles.promo}>BIG FITS. SMALLER PRICES.</div>
    <header className={styles.header}><Link href="/" className={styles.logo}>BAGGATE</Link><Link href="/bag" className={styles.back}>← Back to bag</Link><ThemeToggle /></header>
    <div className={styles.content}><p className={styles.eyebrow}>A LITTLE SOMETHING EXTRA</p><h1>Offers for you</h1><p className={styles.intro}>One good code can make a good fit even better.</p>
      <form className={styles.form} onSubmit={submitCode}><label htmlFor="coupon-code">Have a coupon code?</label><div><input id="coupon-code" value={code} onChange={(event) => { setCode(event.target.value); setError(""); }} placeholder="Enter code" autoComplete="off"/><button type="submit">APPLY</button></div>{error && <p className={styles.error} role="alert">{error}</p>}</form>
      {appliedCoupon && <p className={styles.active}>Currently applied: <strong>{appliedCoupon}</strong> · <Link href="/bag">View updated bag</Link></p>}
      <section className={styles.group}><h2>Available <span>{available.length}</span></h2>{available.length ? <div className={styles.grid}>{available.map((coupon) => offerCard(coupon, true))}</div> : <p className={styles.empty}>No coupons are available for this bag yet.</p>}</section>
      <section className={styles.group}><h2>Unavailable <span>{unavailable.length}</span></h2>{unavailable.length ? <div className={styles.grid}>{unavailable.map((coupon) => offerCard(coupon, false))}</div> : <p className={styles.empty}>You’ve unlocked every current offer.</p>}</section>
    </div>
    <StoreFooter />
  </main>;
}
