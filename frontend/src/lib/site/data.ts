import { CALCULATOR_ASSUMPTIONS, CALCULATOR_DISCLAIMER } from "@/config/calculator";
import { SITE_TAGLINE, SOCIAL_LINKS } from "@/config/navigation";
import type { SocialLink } from "@/config/navigation";
import { sanityFetch } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SITE_SETTINGS_QUERY_RESULT } from "@/sanity/types";

export interface SiteSettings {
  tagline: string;
  socialLinks: readonly SocialLink[];
  nonAdviceDisclaimer: string;
  calculatorAssumptions: string;
}

const SOCIAL_PROFILES = [
  { platform: "tiktok", label: "Orryana auf TikTok" },
  { platform: "instagram", label: "Orryana auf Instagram" },
  { platform: "youtube", label: "Orryana auf YouTube" },
] as const;

export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await sanityFetch<SITE_SETTINGS_QUERY_RESULT>({
    query: SITE_SETTINGS_QUERY,
    tags: ["siteSettings"],
  });

  return {
    tagline: settings?.tagline ?? SITE_TAGLINE,
    socialLinks: settings
      ? SOCIAL_PROFILES.flatMap((profile) => {
          const href = settings.socialLinks?.[profile.platform];
          return href ? [{ ...profile, href }] : [];
        })
      : SOCIAL_LINKS,
    nonAdviceDisclaimer: settings?.nonAdviceDisclaimer ?? CALCULATOR_DISCLAIMER,
    calculatorAssumptions: settings?.calculatorAssumptions ?? CALCULATOR_ASSUMPTIONS,
  };
}
