"use client";

import Image from "next/image";
import ThemeToggle from "../../components/ui/ThemeToggle";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useBagStore } from "../../store/bag-store";
import { useOrderStore } from "../../store/order-store";
import { formatMoney, getOrderTotals } from "../../lib/pricing";
import PaymentLogo from "../../components/ui/PaymentLogo";
import StoreFooter from "../../components/layout/StoreFooter";
import styles from "./checkout.module.css";

type Method = "UPI" | "Card" | "Net banking" | "Cash on delivery";
const banks = ["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Mahindra Bank", "Punjab National Bank", "Bank of Baroda", "Canara Bank"];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useBagStore((state) => state.items);
  const coupon = useBagStore((state) => state.appliedCoupon);
  const saveOrder = useOrderStore((state) => state.saveOrder);
  const [method, setMethod] = useState<Method>("UPI");
  const [upiApp, setUpiApp] = useState("Google Pay");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [holder, setHolder] = useState("");
  const [bank, setBank] = useState("");
  const [address, setAddress] = useState("Saket Giri Goswami · 42, Green Park, New Delhi, 110016 · 98765 43210");
  const [addressForm, setAddressForm] = useState(false);
  const [addressText, setAddressText] = useState("");
  const [processing, setProcessing] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const totals = useMemo(() => getOrderTotals(items, coupon), [items, coupon]);

  useEffect(() => {
    void Promise.all([useBagStore.persist.rehydrate(), useOrderStore.persist.rehydrate()]).then(() => setHydrated(true));
  }, []);
  useEffect(() => { if (hydrated && !items.length) router.replace("/bag"); }, [hydrated, items.length, router]);

  const formattedCard = card.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const cardDigits = card.replace(/\D/g, "");
  const upiValid = /^[\w.-]{2,256}@[\w.-]{2,64}$/.test(upiId.trim());
  const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry);
  const expiryValid = !!expiryMatch && (Number(`20${expiryMatch[2]}`) > new Date().getFullYear() || (Number(`20${expiryMatch[2]}`) === new Date().getFullYear() && Number(expiryMatch[1]) >= new Date().getMonth() + 1));
  const cardValid = cardDigits.length === 16 && expiryValid && cvv.length >= 3 && cvv.length <= 4 && holder.trim().length > 2;
  const canPay = !processing && totals.total > 0 && (method === "UPI" ? upiValid : method === "Card" ? cardValid : method === "Net banking" ? !!bank : totals.total < 500000);

  const pay = () => {
    if (!canPay || processing) return;
    setProcessing(true);
    const methodLabel = method === "UPI" ? `${upiApp} · UPI` : method === "Card" ? `Card ending ${cardDigits.slice(-4)}` : method === "Net banking" ? bank : "Cash on delivery";
    window.setTimeout(() => {
      saveOrder({ id: `BG${Date.now().toString().slice(-8)}`, amountPaise: totals.total, paymentMethod: methodLabel, address, placedAt: new Date().toISOString(), items: structuredClone(items), deliveryEstimate: new Date(Date.now() + 5 * 86400000).toISOString() });
      router.push("/success");
    }, 1100);
  };

  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.logo}>BAGGATE</Link><Link href="/bag" className={styles.back}>← Back to bag</Link><span>DEMO CHECKOUT</span><ThemeToggle /></header>
    <div className={styles.layout}>
      <div className={styles.formColumn}>
        <section className={styles.panel}><div className={styles.panelHeading}><span>01</span><h1>Delivery address</h1></div><div className={styles.address}>{address}<button onClick={()=>setAddressForm(!addressForm)}>{addressForm?"Cancel":"Change / add address"}</button></div>{addressForm&&<div className={styles.addressEdit}><label htmlFor="address">New delivery address</label><textarea id="address" value={addressText} onChange={(e)=>setAddressText(e.target.value)} placeholder="Name, street, city, PIN code, phone"/><button disabled={addressText.trim().length<15} onClick={()=>{setAddress(addressText.trim());setAddressText("");setAddressForm(false);}}>SAVE ADDRESS</button></div>}</section>
        <section className={styles.panel}><div className={styles.panelHeading}><span>02</span><h2>Payment method</h2></div><p className={styles.demoNote}>Demo only · Use synthetic values. No payment will be collected.</p>
          <div className={styles.methods}>{(["UPI","Card","Net banking","Cash on delivery"] as Method[]).map((option)=><button className={method===option?styles.methodActive:styles.method} key={option} onClick={()=>setMethod(option)} aria-pressed={method===option}><span className={styles.methodIcon} aria-hidden="true">{option==="UPI"?"UPI":option==="Card"?"▰":option==="Net banking"?"▥":"₹"}</span>{option}</button>)}</div>
          {method==="UPI"&&<div className={styles.paymentFields}><div className={styles.apps}>{["Google Pay","PhonePe","Paytm"].map((app)=><button className={upiApp===app?styles.appActive:styles.app} key={app} aria-pressed={upiApp===app} onClick={()=>setUpiApp(app)}><PaymentLogo brand={app as "Google Pay"|"PhonePe"|"Paytm"}/><span>{app}</span></button>)}</div><label htmlFor="upi">UPI ID</label><input id="upi" value={upiId} onChange={(e)=>setUpiId(e.target.value)} placeholder="name@bank" autoComplete="off"/>{upiId&&!upiValid&&<small className={styles.error}>Enter a valid UPI ID, for example name@bank.</small>}</div>}
          {method==="Card"&&<div className={styles.paymentFields}><div className={styles.networks}><PaymentLogo brand="Visa"/><PaymentLogo brand="Mastercard"/><PaymentLogo brand="RuPay"/></div><label htmlFor="card">Card number {cardDigits.startsWith("4")?"· Visa":/^5[1-5]/.test(cardDigits)?"· Mastercard":/^6/.test(cardDigits)?"· RuPay":""}</label><input id="card" aria-invalid={!!cardDigits&&cardDigits.length!==16} inputMode="numeric" autoComplete="off" value={formattedCard} onChange={(e)=>setCard(e.target.value)} placeholder="1234 5678 9012 3456"/>{!!cardDigits&&cardDigits.length!==16&&<small className={styles.error}>Enter all 16 digits.</small>}<div className={styles.cardRow}><div><label htmlFor="expiry">Expiry</label><input id="expiry" aria-invalid={!!expiry&& !expiryValid} inputMode="numeric" autoComplete="off" value={expiry} onChange={(e)=>{const raw=e.target.value.replace(/\D/g,"").slice(0,4);setExpiry(raw.length>2?`${raw.slice(0,2)}/${raw.slice(2)}`:raw);}} placeholder="MM/YY"/>{!!expiry&&!expiryValid&&<small className={styles.error}>Enter a valid future date.</small>}</div><div><label htmlFor="cvv">CVV</label><input id="cvv" aria-invalid={!!cvv&&(cvv.length<3||cvv.length>4)} inputMode="numeric" autoComplete="off" value={cvv.replace(/\D/g,"").slice(0,4)} onChange={(e)=>setCvv(e.target.value.replace(/\D/g,""))} placeholder="123"/>{!!cvv&&cvv.length<3&&<small className={styles.error}>Enter 3 or 4 digits.</small>}</div></div><label htmlFor="holder">Cardholder name</label><input id="holder" aria-invalid={!!holder&&holder.trim().length<=2} autoComplete="off" value={holder} onChange={(e)=>setHolder(e.target.value)} placeholder="Name on card"/>{!!holder&&holder.trim().length<=2&&<small className={styles.error}>Enter the name on the card.</small>}<small className={styles.demoNote}>Card and CVV are never saved. Use synthetic demo details.</small></div>}
          {method==="Net banking"&&<div className={styles.paymentFields}><p>Popular banks</p><div className={styles.bankPicks}>{banks.slice(0,4).map((name)=><button className={bank===name?styles.appActive:styles.app} key={name} aria-pressed={bank===name} onClick={()=>setBank(name)}>{name}</button>)}</div><label htmlFor="bank">All banks</label><select id="bank" value={bank} onChange={(e)=>setBank(e.target.value)}><option value="">Choose your bank</option>{banks.map((name)=><option key={name}>{name}</option>)}</select></div>}
          {method==="Cash on delivery"&&<p className={totals.total<500000?styles.codOkay:styles.error}>{totals.total<500000?"Cash on delivery is available for this order.":"Cash on delivery is available only for orders under ₹5,000."}</p>}
        </section>
      </div>
      <aside className={styles.summary} id="summary">
        <h2>Order summary</h2>
        <div className={styles.items}>{items.map((item)=><div className={styles.lineItem} key={`${item.productId}-${item.size}-${item.color}`}><div className={styles.thumb}>{item.image&&<Image src={item.image} alt="" fill sizes="56px"/>}</div><div><b>{item.name}</b><small>{item.color} · {item.size} · Qty {item.quantity}</small></div><span>{formatMoney(item.pricePaise*item.quantity)}</span></div>)}</div>
        <p><span>Total MRP</span><span>{formatMoney(totals.mrp)}</span></p>
        <p><span>Product discount</span><span>− {formatMoney(totals.productDiscount)}</span></p>
        <p><span>Coupon {coupon&&`(${coupon})`}</span><span>− {formatMoney(totals.couponDiscount)}</span></p>
        <p><span>Delivery</span><span>{totals.delivery?formatMoney(totals.delivery):"FREE"}</span></p>
        <p className={styles.total}><strong>Payable</strong><strong>{formatMoney(totals.total)}</strong></p>
        <div className={styles.paymentBar}>
          <a href="#summary">Summary ({items.reduce((sum, item) => sum + item.quantity, 0)})</a>
          <button className={styles.pay} disabled={!canPay} onClick={pay}>{processing?"PROCESSING…":`PAY ${formatMoney(totals.total)}`}</button>
        </div>
        <small className={styles.footnote}>Secure demo checkout · No real payment is processed</small>
      </aside>
    </div>
    <StoreFooter />
  </main>;
}
