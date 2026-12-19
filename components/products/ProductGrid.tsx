"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductGrid.module.css";
import { products } from "../../data/products";

export default function ProductGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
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

  return (
    <section ref={sectionRef} className={styles.section} id="collection" aria-label="Featured collection">
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starOne}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starTwo}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starThree}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starFour}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starFive}`}>★</span>
      <span aria-hidden="true" className={`${styles.star} product-star ${styles.starSix}`}>★</span>
      <div className={styles.grid}>
        {products.map((product) => (
          <article className={styles.card} key={product.name}>
            <div className={styles.imageStage} tabIndex={0} role="img" aria-label={`${product.name}: primary and alternate model photo placeholders`}>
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
              <p className={styles.price}>{product.price}</p>
              <Link className={styles.addButton} href={`/selection/${product.id}`} aria-label={`Choose options for ${product.name}`}>VIEW DETAILS <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
