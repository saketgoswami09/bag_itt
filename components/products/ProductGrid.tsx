"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductGrid.module.css";
import { formatPaise, mrpInPaise, priceInPaise, products } from "../../data/products";

type GridProps = { category: string; setCategory: (category: string) => void };

export default function ProductGrid({ category, setCategory }: GridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasAnimatedList = useRef(false);
  const [sortBy, setSortBy] = useState("featured");
  const [isPending, startTransition] = useTransition();

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => category === "All" || product.category === category);
    if (sortBy === "price-low") filtered.sort((a, b) => priceInPaise(a.price) - priceInPaise(b.price));
    if (sortBy === "price-high") filtered.sort((a, b) => priceInPaise(b.price) - priceInPaise(a.price));
    if (sortBy === "discount") filtered.sort((a, b) => (mrpInPaise(b.price) - priceInPaise(b.price)) / mrpInPaise(b.price) - (mrpInPaise(a.price) - priceInPaise(a.price)) / mrpInPaise(a.price));
    return filtered;
  }, [category, sortBy]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".product-star").forEach((star, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.to(star, {
          y: direction * (85 + index * 18),
          x: direction * (16 + index * 8),
          rotation: direction * (65 + index * 20),
          scale: index % 2 ? 1.3 : 0.7,
          opacity: index % 2 ? 0.4 : 0.95,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (!hasAnimatedList.current) {
      hasAnimatedList.current = true;
      return;
    }

    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = grid.querySelectorAll<HTMLElement>("[data-product-card]");
      if (!cards.length) return;
      gsap.fromTo(cards,
        { autoAlpha: 0, y: 20, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.045, ease: "power2.out", clearProps: "all" },
      );
    }, grid);
    return () => context.revert();
  }, [visibleProducts]);

  return (
    <section ref={sectionRef} className={styles.section} id="collection" aria-label="Featured collection">
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starOne}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starTwo}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starThree}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starFour}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starFive}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starSix}`}>★</span>
      <div className={styles.catalogBar}>
        <p className={styles.catalogTitle}>THE COLLECTION <span>{visibleProducts.length} pieces</span></p>
        <div className={styles.filters}>
          <label>Category <select value={category} onChange={(event) => startTransition(() => setCategory(event.target.value))}><option>All</option>{[...new Set(products.map((product) => product.category))].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Sort by <select value={sortBy} onChange={(event) => startTransition(() => setSortBy(event.target.value))}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="discount">Biggest discount</option></select></label>
        </div>
      </div>
      <div className={styles.grid} ref={gridRef}>
        {isPending ? Array.from({ length: 8 }, (_, index) => <div className={styles.skeletonCard} key={`skeleton-${index}`} aria-hidden="true"><div className={styles.skeletonImage} /><div className={styles.skeletonLine} /><div className={styles.skeletonLineShort} /></div>) : visibleProducts.map((product) => (
          <article className={styles.card} data-product-card key={product.name}>
            <div className={styles.imageStage} tabIndex={0} role="img" aria-label={`${product.name}: primary and alternate product photos`}>
              <div className={`${styles.imagePlaceholder} ${styles.primaryImage}`}>
                {product.image ? <Image className={styles.productPhoto} src={product.image} alt={`${product.name} worn by a model`} fill sizes="(max-width: 700px) 45vw, 23vw" /> : <span className={styles.figure} aria-hidden="true">{product.name.split(" ").slice(-1)[0]}</span>}
              </div>
              <div className={`${styles.imagePlaceholder} ${styles.alternateImage}`} aria-hidden="true">
                {product.alternateImage ? <Image className={styles.productPhoto} src={product.alternateImage} alt="" fill sizes="(max-width: 700px) 45vw, 23vw" /> : <span className={styles.figure}>{product.name.split(" ").slice(-1)[0]}</span>}
              </div>
            </div>
            <div className={styles.details}>
              <p className={styles.brand}>{product.brand}</p>
              <p className={styles.name}>{product.name}</p>
              <div className={styles.pricing}><strong>{formatPaise(priceInPaise(product.price))}</strong><del>{formatPaise(mrpInPaise(product.price))}</del><span>{Math.round((mrpInPaise(product.price) - priceInPaise(product.price)) / mrpInPaise(product.price) * 100)}% OFF</span></div>
              <Link className={styles.addButton} href={`/selection/${product.id}`} aria-label={`Choose options for ${product.name}`}>VIEW DETAILS <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </div>
      {!isPending && visibleProducts.length === 0 && <p className={styles.empty}>No pieces match this category yet.</p>}
    </section>
  );
}
