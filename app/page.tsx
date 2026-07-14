import dynamic from "next/dynamic";
import { SiteShell } from "@/components/layout/site-shell";
import { portfolioData } from "@/constants/data";
import { AboutSection } from "@/sections/about-section";
import { AchievementsSection } from "@/sections/achievements-section";
import { CertificationsSection } from "@/sections/certifications-section";
import { EducationSection } from "@/sections/education-section";
import { ExperienceSection } from "@/sections/experience-section";
import { FooterSection } from "@/sections/footer-section";
import { HeroSection } from "@/sections/hero-section";
import { ServicesSection } from "@/sections/services-section";
import { SkillsSection } from "@/sections/skills-section";

const ProjectsSection = dynamic(() => import("@/sections/projects-section").then((mod) => mod.ProjectsSection));
const TestimonialsSection = dynamic(() =>
  import("@/sections/testimonials-section").then((mod) => mod.TestimonialsSection)
);
const ContactSection = dynamic(() => import("@/sections/contact-section").then((mod) => mod.ContactSection));

export default function HomePage() {
  const personalizedData = {
    ...portfolioData,
    navigation: {
      ...portfolioData.navigation,
      items: portfolioData.navigation.items.filter((item) => {
        if (item.id === "certifications") {
          return portfolioData.certifications.items.length > 0;
        }

        if (item.id === "testimonials") {
          return portfolioData.testimonials.items.length > 0;
        }

        return true;
      })
    }
  };

  return (
    <SiteShell data={personalizedData}>
      <HeroSection data={portfolioData} />
      <AboutSection data={portfolioData} />
      <EducationSection data={portfolioData} />
      <ExperienceSection data={portfolioData} />
      <SkillsSection data={portfolioData} />
      <ProjectsSection data={portfolioData} />
      {portfolioData.certifications.items.length > 0 ? <CertificationsSection data={portfolioData} /> : null}
      <AchievementsSection data={portfolioData} />
      <ServicesSection data={portfolioData} />
      {portfolioData.testimonials.items.length > 0 ? <TestimonialsSection data={portfolioData} /> : null}
      <ContactSection data={portfolioData} />
      <FooterSection data={portfolioData} />
    </SiteShell>
  );
}
