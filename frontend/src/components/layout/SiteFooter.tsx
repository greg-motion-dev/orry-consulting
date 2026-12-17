import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Logo } from "@/components/brand/Logo";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import {
  ChevronRightIcon,
  HeartIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { WaveDivider } from "@/components/layout/WaveDivider";
import { FOOTER_COLUMNS } from "@/config/navigation";
import type { SocialPlatform } from "@/config/navigation";
import { getSiteSettings } from "@/lib/site/data";

const SOCIAL_ICONS: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
};

const FOCUS_RING_CLASS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const FOOTER_ENTRY_CLASS = `group flex cursor-pointer items-center justify-center gap-2 rounded-sm whitespace-nowrap sm:justify-between sm:gap-8 lg:gap-4 py-1 text-white/80 transition-colors hover:text-white ${FOCUS_RING_CLASS}`;

function FooterChevron() {
  return (
    <ChevronRightIcon className="size-4 shrink-0 text-brand-coral transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
  );
}

export async function SiteFooter() {
  const { tagline, socialLinks } = await getSiteSettings();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-24 text-white">
      <WaveDivider />
      <div className="bg-brand-cyan-dark">
        <div className={`${PAGE_CONTAINER_CLASS} pt-12 pb-10 lg:pt-16`}>
          <div className="grid justify-items-center gap-12 text-center sm:grid-cols-2 sm:justify-items-start sm:text-left lg:grid-cols-4 lg:justify-items-stretch lg:gap-8 xl:gap-12">
            <div className="flex flex-col items-center gap-8 sm:items-start">
              <Logo tone="light" className="h-9 w-auto lg:h-11" />
              <p className="max-w-xs text-lg leading-relaxed text-white/80">{tagline}</p>
              <ul className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform];
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        aria-label={social.label}
                        className={`inline-flex size-13 items-center justify-center rounded-full border border-white/30 text-white/85 transition-colors hover:border-white hover:text-white ${FOCUS_RING_CLASS}`}
                      >
                        <Icon className="size-6" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col items-center sm:items-start">
                <h2 className="font-heading text-xl font-medium text-white/90">{column.title}</h2>
                <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-brand-coral" />
                <ul className="mt-6 inline-flex flex-col items-center gap-3 sm:items-stretch lg:flex lg:w-full">
                  {column.entries.map((entry) => (
                    <li key={entry.label}>
                      {entry.type === "link" ? (
                        <Link href={entry.href} className={FOOTER_ENTRY_CLASS}>
                          {entry.label}
                          <FooterChevron />
                        </Link>
                      ) : (
                        <CookieSettingsButton className={`${FOOTER_ENTRY_CLASS} w-full text-center sm:text-left`}>
                          {entry.label}
                          <FooterChevron />
                        </CookieSettingsButton>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/15 pt-8 text-center text-white/75 sm:flex-row sm:justify-between sm:text-left">
            <p>© {currentYear} Orryana. Alle Rechte vorbehalten.</p>
            <p className="flex items-center gap-3">
              Made for deine finanzielle Zukunft.
              <HeartIcon className="size-6 text-brand-coral" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
