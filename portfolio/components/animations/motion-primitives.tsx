"use client";

import { type ReactNode } from "react";
import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { MOTION } from "@/lib/constants";

// ─── Shared Variants ──────────────────────────────────────────

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION.duration.normal,
      ease: MOTION.ease.smooth,
    },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION.duration.normal,
      ease: MOTION.ease.smooth,
    },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION.duration.normal,
      ease: MOTION.ease.smooth,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION.duration.normal,
      ease: MOTION.ease.smooth,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: MOTION.stagger.normal,
      delayChildren: 0.1,
    },
  },
};

// ─── Motion Wrapper: FadeIn ───────────────────────────────────

interface MotionWrapperProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
}

export function MotionFadeIn({
  children,
  delay = 0,
  ...props
}: MotionWrapperProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION.duration.normal,
            ease: MOTION.ease.smooth,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ─── Motion Wrapper: Stagger Container ───────────────────────

interface StaggerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  staggerDelay?: number;
}

export function MotionStagger({
  children,
  staggerDelay = MOTION.stagger.normal,
  ...props
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ─── Motion Wrapper: Stagger Item ─────────────────────────────

export function MotionStaggerItem({
  children,
  ...props
}: MotionWrapperProps) {
  return (
    <motion.div variants={fadeInUp} {...props}>
      {children}
    </motion.div>
  );
}

// ─── Motion Wrapper: Scale In ─────────────────────────────────

export function MotionScaleIn({
  children,
  delay = 0,
  ...props
}: MotionWrapperProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            duration: MOTION.duration.normal,
            ease: MOTION.ease.smooth,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ─── Page Transition Wrapper ──────────────────────────────────

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: MOTION.duration.normal,
        ease: MOTION.ease.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}
