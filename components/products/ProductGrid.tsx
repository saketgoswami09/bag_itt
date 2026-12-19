"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductGrid.module.css";

const products = [
  { brand: "BAGGATE STUDIO", name: "Black denim jacket", price: "₹ 4,250.00", image: "/assets/images/Black Denim Jacket with Red Label-2.png", alternateImage: "/assets/images/Washed-Black Denim Trucker Jacket Against Vermilion Wall-1.png" },
  { brand: "BAGGATE STUDIO", name: "Black ribbed tank", price: "₹ 1,850.00", image: "/assets/images/Black ribbed tank on male model-2.png", alternateImage: "/assets/images/Black ribbed tank on vermilion wall-1.png" },
  { brand: "BAGGATE STUDIO", name: "Midnight plum camp collar shirt", price: "₹ 2,850.00", image: "/assets/images/Midnight Plum Camp Collar Shirt.png", alternateImage: "/assets/images/Midnight plum camp collar shirt2.png" },
  { brand: "BAGGATE STUDIO", name: "Warm ecru oversized tee", price: "₹ 1,450.00", image: "/assets/images/Warm Ecru BAGIT Oversized Tee-2.png", alternateImage: "/assets/images/Ecru oversized tee against vermilion-1.png" },
  { brand: "BAGGATE STUDIO", name: "The city windbreaker", price: "₹ 4,850.00" },
  { brand: "BAGGATE STUDIO", name: "Sunday morning crewneck", price: "₹ 2,950.00" },
  { brand: "BAGGATE STUDIO", name: "The throw-on overshirt", price: "₹ 3,250.00" },
  { brand: "BAGGATE STUDIO", name: "Everyday ribbed tank", price: "₹ 1,150.00" },
  { brand: "BAGGATE STUDIO", name: "Off-duty wide leg jeans", price: "₹ 3,950.00", image: "/assets/images/BAGIT wide-leg jeans studio portrait-2.png", alternateImage: "/assets/images/Off-duty wide-leg jeans on vermilion wall-1.png" },
  { brand: "BAGGATE STUDIO", name: "Soft structure trousers", price: "₹ 3,450.00" },
  { brand: "BAGGATE STUDIO", name: "Easy move track pants", price: "₹ 2,750.00" },
  { brand: "BAGGATE STUDIO", name: "Relaxed fit denim shorts", price: "₹ 2,150.00" },
  { brand: "BAGGATE STUDIO", name: "After hours denim", price: "₹ 3,850.00" },
  { brand: "BAGGATE STUDIO", name: "Weekend court sneakers", price: "₹ 4,650.00" },
  { brand: "BAGGATE STUDIO", name: "Low-key everyday bag", price: "₹ 2,250.00" },
  { brand: "BAGGATE STUDIO", name: "Everywhere canvas tote", price: "₹ 1,250.00" },
];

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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
