import { AboutSection } from "@/components/home/AboutSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeCalculatorSection } from "@/components/home/HomeCalculatorSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { RatgeberSection } from "@/components/home/RatgeberSection";
import { TikTokSection } from "@/components/home/TikTokSection";
import { getHomePageContent } from "@/lib/home/data";

export default async function HomePage() {
  const content = await getHomePageContent();

  return (
    <>
      <HeroSection content={content.hero} />
      <RatgeberSection content={content.ratgeber} />
      <HomeCalculatorSection content={content.calculator} />
      <AboutSection content={content.about} />
      <TikTokSection content={content.tiktok} />
      <NewsletterSection content={content.newsletter} />
      <FaqSection content={content.faq} />
    </>
  );
}
