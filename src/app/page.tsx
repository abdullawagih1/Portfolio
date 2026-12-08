import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/hero";
import { RoleStrip } from "@/components/sections/role-strip";
import { TechMarquee } from "@/components/tech-marquee";
import { FeaturedWork } from "@/components/sections/featured-work";
import { ArchitectureHighlightsSection } from "@/components/sections/architecture-highlights";
import { HowIArchitect } from "@/components/sections/how-i-architect";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { ExperienceSection } from "@/components/sections/experience-section";
import { TeachingPreview } from "@/components/sections/teaching-preview";
import { HackathonPreview } from "@/components/sections/hackathon-preview";
import { PublicationPreview } from "@/components/sections/publication-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { AskPortfolio } from "@/components/sections/ask-portfolio";
import { ModeOrdered } from "@/components/mode-ordered";

export const metadata = buildMetadata({
  title: "Abdullah Wagih | AI Engineer | Generative AI Engineer",
  description:
    "Portfolio of Abdullah Wagih, an AI Engineer and Generative AI Engineer with 3+ years of experience building enterprise AI products across LLMs, RAG, AI agents, computer vision, and NLP for clients in Egypt and Saudi Arabia.",
  path: "/",
});

// Section order per audience. Engineer mode leads with the work; Instructor
// mode leads with teaching. The hero and the chat always come first.
const order = {
  engineer: [
    "featured-work",
    "role-strip",
    "tech-marquee",
    "experience",
    "how-i-architect",
    "architecture-highlights",
    "capabilities",
    "teaching",
    "hackathons",
    "publication",
  ],
  instructor: [
    "teaching",
    "hackathons",
    "publication",
    "featured-work",
    "experience",
    "how-i-architect",
    "capabilities",
  ],
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AskPortfolio />
      <ModeOrdered
        order={order}
        sections={[
          { id: "role-strip", node: <RoleStrip /> },
          { id: "tech-marquee", node: <TechMarquee /> },
          { id: "featured-work", node: <FeaturedWork /> },
          { id: "architecture-highlights", node: <ArchitectureHighlightsSection /> },
          { id: "how-i-architect", node: <HowIArchitect /> },
          { id: "capabilities", node: <CapabilitiesSection /> },
          { id: "experience", node: <ExperienceSection /> },
          { id: "teaching", node: <TeachingPreview /> },
          { id: "hackathons", node: <HackathonPreview /> },
          { id: "publication", node: <PublicationPreview /> },
        ]}
      />
      <ContactCta />
    </>
  );
}
