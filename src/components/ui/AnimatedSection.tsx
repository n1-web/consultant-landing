"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  alt?: boolean;
}

export function AnimatedSection({
  children,
  className = "",
  id,
  delay = 0,
  alt = false,
}: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      className={`${alt ? "section-alt" : ""} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.section>
  );
}
