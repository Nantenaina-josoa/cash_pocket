"use client";
import { motion, useReducedMotion } from "motion/react";
export default function Reveal({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduce ? {} : { y: [9, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
