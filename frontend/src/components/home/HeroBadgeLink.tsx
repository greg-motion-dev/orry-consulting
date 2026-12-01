"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import type { ComponentType } from "react";
import { EuroCircleIcon, GrowthChartIcon, PiggyBankIcon } from "@/components/icons/Icons";
import type { HeroBadge, HeroBadgeIcon, HeroBadgePosition, HeroBadgeTone } from "@/content/home";

const BADGE_ICONS: Record<HeroBadgeIcon, ComponentType<{ className?: string }>> = {
  piggyBank: PiggyBankIcon,
  euro: EuroCircleIcon,
  growthChart: GrowthChartIcon,
};

const BADGE_TONE_CLASSES: Record<HeroBadgeTone, string> = {
  coral: "bg-brand-coral",
  cyan: "bg-brand-cyan",
};

const BADGE_POSITION_CLASSES: Record<HeroBadgePosition, string> = {
  topRight: "top-[-2%] right-[-6%] sm:top-[4%] sm:right-[-10%] lg:right-[-8%]",
  middleLeft: "top-[52%] left-[-8%] sm:top-[46%] sm:left-[-18%] lg:left-[-24%] xl:left-[-22%]",
  bottomRight: "top-[82%] right-[-6%] sm:top-[74%] sm:right-[-14%] lg:right-[-10%] xl:right-[-6%] 2xl:right-[-10%]",
};

const BADGE_FLOAT_DELAYS: Record<HeroBadgePosition, number> = {
  topRight: 0,
  middleLeft: 1.2,
  bottomRight: 2.4,
};

interface HeroBadgeLinkProps {
  badge: HeroBadge;
}

export function HeroBadgeLink({ badge }: HeroBadgeLinkProps) {
  const Icon = BADGE_ICONS[badge.icon];

  return (
    <m.div
      className={`absolute z-10 sm:w-48 lg:w-52 3xl:w-60 ${BADGE_POSITION_CLASSES[badge.position]}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { duration: 0.5, delay: 0.2 + BADGE_FLOAT_DELAYS[badge.position] / 4 },
        y: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: BADGE_FLOAT_DELAYS[badge.position],
        },
      }}
    >
      <Link
        href={badge.href}
        className="group relative flex flex-col items-center gap-0.5 rounded-xl bg-surface/75 px-3 pt-6 pb-2.5 text-center whitespace-nowrap shadow-[0_18px_40px_-18px_rgb(17_24_28/0.35)] ring-1 ring-surface backdrop-blur-md transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-surface/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:pt-8 sm:pb-4"
      >
        <span
          className={`absolute -top-4 left-1/2 flex size-8 -translate-x-1/2 items-center justify-center rounded-full text-surface shadow-md sm:-top-6 sm:size-12 ${BADGE_TONE_CLASSES[badge.tone]}`}
        >
          <Icon className="size-4 sm:size-6" />
        </span>
        <span className="font-heading text-xs font-bold text-ink sm:text-base 3xl:text-lg">{badge.label}</span>
        <span className="hidden text-[0.8rem] text-ink-muted sm:block 3xl:text-sm">{badge.description}</span>
      </Link>
    </m.div>
  );
}
