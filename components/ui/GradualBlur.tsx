"use client";

import { useMemo, type CSSProperties, type ReactNode } from "react";
import styles from "./GradualBlur.module.css";

type GradualBlurProps = {
  position?: "top" | "bottom";
  strength?: number;
  height?: string;
  divCount?: number;
  zIndex?: number;
  fixed?: boolean;
  className?: string;
};

const DIRECTION = { top: "to top", bottom: "to bottom" } as const;

export default function GradualBlur({
  position = "bottom",
  strength = 2,
  height = "10rem",
  divCount = 5,
  zIndex = 30,
  fixed = false,
  className,
}: GradualBlurProps) {
  const blurDivs = useMemo(() => {
    const increment = 100 / divCount;
    const direction = DIRECTION[position];
    const divs: ReactNode[] = [];

    for (let i = 1; i <= divCount; i++) {
      const blur = 0.0625 * i * strength;
      const p1 = Math.round((increment * i - increment) * 10) / 10;
      const p2 = Math.round(increment * i * 10) / 10;
      const p3 = Math.round((increment * i + increment) * 10) / 10;
      const p4 = Math.round((increment * i + increment * 2) * 10) / 10;

      let gradient = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) gradient += `, black ${p3}%`;
      if (p4 <= 100) gradient += `, transparent ${p4}%`;
      const mask = `linear-gradient(${direction}, ${gradient})`;

      divs.push(
        <div
          key={i}
          className={styles.layer}
          style={{
            maskImage: mask,
            WebkitMaskImage: mask,
            backdropFilter: `blur(${blur.toFixed(3)}rem)`,
            WebkitBackdropFilter: `blur(${blur.toFixed(3)}rem)`,
          }}
        />,
      );
    }
    return divs;
  }, [position, strength, divCount]);

  const placement: CSSProperties = { [position]: 0, height, zIndex, position: fixed ? "fixed" : "absolute" };

  return (
    <div className={`${styles.container} ${className ?? ""}`} style={placement} aria-hidden="true">
      {blurDivs}
    </div>
  );
}
