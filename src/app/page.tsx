import type { Metadata } from "next";
import AboutHome from "@/components/home/AboutHome";
import ContactHome from "@/components/home/ContactHome";
import HeroHome from "@/components/home/HeroHome";
import PartnersSlider from "@/components/PartnerSlider";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import {
  getMediaBySlug,
  getPageBySlug,
  getPagesBySlugs,
  getPartners,
} from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("fooldal", "/");
}

export default async function HomePage() {
  const [
    introductionPage,
    welcomeImage,
    aboutPages,
    aboutImage,
    contactPage,
    partners,
  ] = await Promise.all([
    getPageBySlug("bemutatkozas"),
    getMediaBySlug("bocskaiallatorvos-hero"),
    getPagesBySlugs(["rolunk", "kepzett-orvosok"]),
    getMediaBySlug("bocskaiallatorvos-udvozles"),
    getPageBySlug("kapcsolat-adatok"),
    getPartners(),
  ]);

  return (
    <div>
      <HeroHome introductionPage={introductionPage} welcomeImage={welcomeImage} />
      <Services />
      <AboutHome aboutPages={aboutPages} heroImage={aboutImage} />
      <Reviews />
      <ContactHome contactPage={contactPage} />
      <PartnersSlider partners={partners} />
    </div>
  );
}
