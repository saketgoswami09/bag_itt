"use client";

import Image from "next/image";
import ThemeToggle from "../ui/ThemeToggle";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPaise, mrpInPaise, priceInPaise, products } from "../../data/products";
import { useBagStore } from "../../store/bag-store";
import styles from "./Selection.module.css";
import StoreFooter from "../layout/StoreFooter";

export default function Selection({ productId }: { productId: string }) {
  const product = products.find((item) => item.id === productId);
  const addItem = useBagStore((state) => state.addItem);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // A direct product URL can be the first page visited in this tab.
    void useBagStore.persist.rehydrate().then(() => setReady(true));
  }, []);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("Black");
  const [added, setAdded] = useState(false);
  if (!product) return <main className={styles.notFound}><ThemeToggle /><Link href="/#collection">Return to shop</Link><h1>Product not found</h1></main>;

  const pricePaise = priceInPaise(product.price);
  const mrpPaise = mrpInPaise(product.price);
  return <main className={styles.page}>
    <header className={styles.nav}><Link href="/" className={styles.logo}>BAGGATE</Link><Link href="/#collection">SHOP</Link><Link href="/bag">BAG</Link><ThemeToggle /></header>
    <div className={styles.layout}>
      <div className={styles.gallery}>
        <div className={styles.mainImage}>{product.image ? <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 960px) 45vw, 25vw" /> : <div className={styles.placeholder}>Product image coming soon</div>}</div>
        {product.alternateImage && <div className={styles.secondImage}><Image src={product.alternateImage} alt={`${product.name}, alternate view`} fill sizes="(max-width: 960px) 45vw, 25vw" /></div>}
      </div>
      <section className={styles.details}><Link href="/#collection" className={styles.return}>← Return to Shop</Link><p className={styles.brand}>{product.brand}</p><h1>{product.name}</h1><p className={styles.price}>{formatPaise(pricePaise)} <del>{formatPaise(mrpPaise)}</del></p><p className={styles.tax}>MRP inclusive of all taxes</p>
        <div className={styles.option}><div className={styles.optionHeader}><span>Color</span><span>{color}</span></div><div className={styles.colors}>{["Black","Ecru","Blue"].map((value)=><button key={value} type="button" aria-label={`Select ${value}`} aria-pressed={color===value} onClick={()=>{setColor(value);setAdded(false)}} className={`${styles.swatch} ${styles[value.toLowerCase()]} ${color===value?styles.selected:""}`} />)}</div></div>
        <div className={styles.option}><div className={styles.optionHeader}><span>Size</span><span>{size || "Select a size"}</span></div><div className={styles.sizes}>{["XS","S","M","L","XL"].map((value)=><button key={value} type="button" aria-pressed={size===value} className={size===value?styles.sizeSelected:""} onClick={()=>{setSize(value);setAdded(false)}}>{value}</button>)}</div></div>
        <button className={styles.add} disabled={!ready || !size} onClick={()=>{addItem({productId:product.id,name:product.name,pricePaise,mrpPaise,image:product.image,size,color});setAdded(true);}}>{added?"ADDED TO BAG ✓":`ADD TO BAG · ${formatPaise(pricePaise)}`}</button>
        {added && <Link className={styles.bagLink} href="/bag">View bag</Link>}
      </section>
    </div>
    <StoreFooter />
  </main>;
}
