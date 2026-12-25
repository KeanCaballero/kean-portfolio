import { Hero } from "@/components/hero";
import { ProjectIndex } from "@/components/project-index";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProjectIndex />
      <CapabilitiesSection />
      <ContactFooter />
    </main>
  );
}
