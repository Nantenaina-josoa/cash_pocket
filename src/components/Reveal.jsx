"use client";
import { motion, useReducedMotion } from "motion/react";
export default function Reveal({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        reduce
          ? {}
          : { y: [14, 0], opacity: [0.75, 1] }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
