/**
 * WealthyVibes — Shared Framer Motion animation system
 * Import variants + hooks from here; never define per-file.
 */
import { useInView } from "framer-motion";
import { useRef } from "react";

// ─── Page-level entry (fade + glide up on mount) ─────────────────────────────
export const pageVariants = {
  initial:  { opacity: 0, y: 22 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  exit:     { opacity: 0, y: -14, transition: { duration: 0.3,  ease: [0.22, 1, 0.36, 1] } },
};

// ─── Scroll-reveal section (fade + lift, triggers once in-view) ──────────────
export const revealVariants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

// ─── Stagger container (wraps a list of staggered children) ──────────────────
export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.075, delayChildren: 0.1 } },
};

// ─── Stagger child card (used inside staggerContainer) ───────────────────────
export const staggerChild = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

// ─── Card hover lift ─────────────────────────────────────────────────────────
export const cardHover = {
  rest:  { y: 0,  boxShadow: "0 1px 3px rgba(26,61,43,0.06)" },
  hover: { y: -5, boxShadow: "0 16px 36px rgba(26,61,43,0.13)", transition: { duration: 0.25, ease: "easeOut" } },
};

// ─── Button tap scale-down ────────────────────────────────────────────────────
export const buttonTap = { scale: 0.97 };
export const buttonHover = { opacity: 0.88 };

// ─── Hook: triggers revealVariants when element enters viewport ──────────────
export function useScrollReveal(margin = "-80px") {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin } as Parameters<typeof useInView>[1]);
  return { ref, animate: isInView ? "visible" : "hidden" };
}
