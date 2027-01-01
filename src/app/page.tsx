import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { EducationSection } from "@/components/sections/education-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { LeadershipSection } from "@/components/sections/leadership-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EDUCATION, PERSONAL_INFO, SITE_META } from "@/data/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  alternateName: PERSONAL_INFO.concept,
  description: SITE_META.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  alumniOf: EDUCATION.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.institution,
  })),
  sameAs: [PERSONAL_INFO.githubUrl, PERSONAL_INFO.linkedinUrl],
  email: `mailto:${PERSONAL_INFO.email}`,
};

/**
 * Complete single-page portfolio with verified JSON-LD Person schema.
 * Dedicated project case studies are statically generated at /projects/[slug].
 */
export default function HomePage() {
  return (
    <main
      id="main-content"
      className="relative flex-1 bg-background text-foreground"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />

      <div id="journey" className="scroll-mt-24">
        <EducationSection />
        <AchievementsSection />
        <LeadershipSection />
        <CertificationsSection />
      </div>

      <ContactSection />
    </main>
  );
}
