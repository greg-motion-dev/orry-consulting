"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const SOFT_EASE = [0.22, 1, 0.36, 1] as const;

interface ExpandPanelProps {
  id: string;
  isOpen: boolean;
  children: ReactNode;
}

export function ExpandPanel({ id, isOpen, children }: ExpandPanelProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <m.div
      id={id}
      initial={false}
      animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: SOFT_EASE }}
      aria-hidden={!isOpen}
      inert={!isOpen}
      className="overflow-hidden"
    >
      {children}
    </m.div>
  );
}
