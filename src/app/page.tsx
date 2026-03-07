import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { Villa } from "@/components/home/villa";
import { Rita } from "@/components/home/rita";
import { Attivita } from "@/components/home/attivita";
import { Cta } from "@/components/home/cta";
import { SectionDivider } from "@/components/section-divider";
import { ParallaxBlobs } from "@/components/parallax-blobs";

/** Next-section background colors for organic wave dividers */
const COLORS = {
  cream: "#FAF9F6",
  creamWarm: "#F9F7F2",
  white: "#ffffff",
  sage: "#4A6741",
} as const;

export default function HomePage() {
  return (
    <>
      <ParallaxBlobs />
      <div className="grain-overlay relative z-10">
        <Hero />
        <SectionDivider fill={COLORS.cream} />
        <AboutSection />
        <SectionDivider fill={COLORS.cream} flip />
        <Villa />
        <SectionDivider fill={COLORS.creamWarm} />
        <Rita />
        <SectionDivider fill={COLORS.white} flip />
        <Attivita />
        <SectionDivider fill={COLORS.sage} />
        <Cta />
      </div>
    </>
  );
}
