"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stars = ["star-one", "star-two", "star-three", "star-four", "star-five"];

type HeroProps = { bagCount: number };

export default function Hero({ bagCount }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    if (!hero) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".intro",
        { y: 34, autoAlpha: 0, filter: "blur(8px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".intro",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".star").forEach((star, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.to(star, {
          y: direction * (100 + index * 24),
          x: direction * (24 + index * 10),
          rotation: direction * (55 + index * 18),
          scale: index % 2 ? 1.35 : 0.65,
          opacity: index % 2 ? 0.4 : 1,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <>
      <div className="promo">BIG FITS. SMALLER PRICES.</div>
      <header className="header">
        <a className="wordmark" href="#home" aria-label="Baggate home">BAGGATE</a>
        <Link className="bag-button" href="/bag" aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
          <span className="bag-count" aria-live="polite">{bagCount}</span>
        </Link>
        <button className="menu" aria-label="Open menu"><span /><span /><span /></button>
      </header>
      <section ref={heroRef} className="hero" id="home" aria-label="Baggate denim collection">
        <p className="intro">Meet your new daily obsession. Premium denim, clean stitching, and relaxed fits that bring the energy without trying too hard. From everyday plans to last-minute scenes, our jeans keep your fit on point. Your mood. Your rules. Bag it.</p>
        <div className="product-wrap">
          <Image className="jeans" src="/optimized/jeans.webp" alt="Blue embellished Brasil wide-leg jeans" fill priority sizes="(max-width: 600px) 82vw, 34vw" />
        </div>
        {stars.map((star) => <span aria-hidden="true" className={`star ${star}`} key={star}>★</span>)}
        <p className="side-note">DENIM, WITH<br />A LITTLE EXTRA.</p>
      </section>
    </>
  );
}
