import { Logo } from "@/components/brand/Logo";
import { MainNavLinks } from "@/components/layout/MainNavLinks";
import { MobileNav } from "@/components/layout/MobileNav";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { StarterGuideButton } from "@/components/layout/StarterGuideButton";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-canvas/95 shadow-[0_10px_30px_-18px_rgb(17_24_28/0.25)] backdrop-blur-md">
      <div className={`${PAGE_CONTAINER_CLASS} flex h-18 items-center justify-between gap-6 lg:h-24`}>
        <Logo eager className="h-7 w-auto sm:h-8 lg:h-10" />
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-10 lg:flex 2xl:gap-14">
          <MainNavLinks layout="inline" />
          <StarterGuideButton />
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
