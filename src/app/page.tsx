import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Solutions } from "@/components/sections/Solutions";
import { CloudBanking } from "@/components/sections/CloudBanking";
import { Features } from "@/components/sections/Features";
import { DigitalBanking } from "@/components/sections/DigitalBanking";
import { PaperlessCTA } from "@/components/sections/PaperlessCTA";
import { Resources } from "@/components/sections/Resources";
import { CaseStudies } from "@/components/sections/CaseStudies";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Solutions />
        <CloudBanking />
        <Features />
        <DigitalBanking />
        <PaperlessCTA />
        <Resources />
        <CaseStudies />
        <PaperlessCTA id="contact" />
      </main>
      <Footer />
    </>
  );
}
