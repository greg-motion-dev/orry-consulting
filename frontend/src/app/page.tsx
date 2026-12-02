import { AboutSection } from "@/components/home/AboutSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeCalculatorSection } from "@/components/home/HomeCalculatorSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { RatgeberSection } from "@/components/home/RatgeberSection";
import { TikTokSection } from "@/components/home/TikTokSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RatgeberSection />
      <HomeCalculatorSection />
      <AboutSection />
      <TikTokSection />
      <NewsletterSection />
      <FaqSection />
    </>
  );
}
