"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

type MaskTextProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
};

export function MaskText({
  children,
  className,
  delay = 0,
  once = true,
}: MaskTextProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "-8% 0px" });

  return (
    <span ref={ref} className={`mask-line ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "112%" }}
        animate={{ y: reduce || inView ? "0%" : "112%" }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration: 1,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }
        }
      >
        {children}
      </motion.span>
    </span>
  );
}
