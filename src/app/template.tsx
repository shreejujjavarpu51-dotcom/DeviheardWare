"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

// The first page load is not faded (keeps server-rendered content visible
// immediately); every later client-side navigation gets a smooth transition.
let hasNavigated = false;

/** Smooth fade transition each time the visitor moves to another page. */
export default function Template({ children }: { children: ReactNode }) {
  const [initial] = useState(() => (hasNavigated ? { opacity: 0, y: 10 } : false));

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
