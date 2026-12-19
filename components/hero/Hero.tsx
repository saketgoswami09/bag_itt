"use client";

import Image from "next/image";
import ThemeToggle from "../ui/ThemeToggle";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { products } from "../../data/products";

const stars = ["star-one", "star-two", "star-three", "star-four", "star-five"];

const categories = [...new Set(products.map((product) => product.category))];
type HeroProps = { bagCount: number; onCategory: (category: string) => void };

export default function Hero({ bagCount, onCategory }: HeroProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    if (!hero) return;

    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference)", () => {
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

    context.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const listeners = new AbortController();
      const options = { signal: listeners.signal };

      // ScrollTrigger moves the wrapper. Only the glyph follows the pointer.
      hero.querySelectorAll<HTMLElement>(".star").forEach((star) => {
        const glyph = star.firstElementChild;
        if (!glyph) return;
        const follow = { duration: 0.35, ease: "power3.out" };
        const moveX = gsap.quickTo(glyph, "x", follow);
        const moveY = gsap.quickTo(glyph, "y", follow);
        const lift = gsap.to(glyph, {
          scale: 1.4, rotation: 24, duration: 0.4, ease: "back.out(2)", paused: true,
        });

        star.addEventListener("pointerenter", () => lift.play(), options);
        star.addEventListener("pointermove", (event) => {
          const bounds = star.getBoundingClientRect();
          moveX((event.clientX - bounds.left - bounds.width / 2) * 0.5);
          moveY((event.clientY - bounds.top - bounds.height / 2) * 0.5);
        }, options);
        star.addEventListener("pointerleave", () => {
          moveX(0);
          moveY(0);
          lift.reverse();
        }, options);
      });
      return () => listeners.abort();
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
        <ThemeToggle />
        <button className="menu" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><span /><span /><span /></button>
        <dialog className="shop-menu" ref={menu} aria-label="Shop navigation">
          <button onClick={() => menu.current?.close()}>Close &times;</button>
          <nav>
            {["All", ...categories].map(category => (
              <a href="#collection" key={category} onClick={() => {
                menu.current?.close();
                onCategory(category);
              }}>
                {category === "All" ? "Shop all" : category}
              </a>
            ))}
            <Link href="/bag" onClick={() => menu.current?.close()}>Bag ({bagCount})</Link>
          </nav>
        </dialog>
      </header>
      <section ref={heroRef} className="hero" id="home" aria-label="Baggate denim collection">
        <div className="intro">
          <p>Meet your new daily obsession. Premium denim, clean stitching, and relaxed fits that bring the energy without trying too hard. From everyday plans to last-minute scenes, our jeans keep your fit on point. Your mood. Your rules. Bag it.</p>
          <a className="explore" href="#collection">
            Explore Collection <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="product-wrap">
          <Image className="jeans" src="/optimized/jeans.webp" alt="Blue embellished Brasil wide-leg jeans" fill priority sizes="(max-width: 600px) 94vw, 49vw" />
        </div>
        {stars.map((star) => <span aria-hidden="true" className={`star ${star}`} key={star}><span>★</span></span>)}
        <p className="side-note">DENIM, WITH<br />A LITTLE EXTRA.</p>
      </section>
    </>
  );
}
