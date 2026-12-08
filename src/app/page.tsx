import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { Villa } from "@/components/home/villa";
import { Presenza } from "@/components/home/presenza";
import { Attivita } from "@/components/home/attivita";
import { Cta } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Villa />
      <Presenza />
      <Attivita />
      <Cta />
    </>
  );
}
