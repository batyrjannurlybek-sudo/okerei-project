import { Header } from "@/components/Header";
import { FloatingWhatsApp, MobileCTABar } from "@/components/FloatingCTA";
import { FaqJsonLd } from "@/components/JsonLd";
import { Hero } from "@/features/Hero";
import { StatsStrip } from "@/features/StatsStrip";
import { About } from "@/features/About";
import { Courses } from "@/features/Courses";
import { WhyUs } from "@/features/WhyUs";
import { Process } from "@/features/Process";
import { Results } from "@/features/Results";
import { Testimonials } from "@/features/Testimonials";
import { Gallery } from "@/features/Gallery";
import { LeadForm } from "@/features/LeadForm";
import { Faq } from "@/features/Faq";
import { Branches } from "@/features/Branches";
import { Contact } from "@/features/Contact";
import { Footer } from "@/features/Footer";

export default function Home() {
  return (
    <>
      <FaqJsonLd />
      <Header />
      <main className="flex-1 pb-16 md:pb-0">
        <Hero />
        <StatsStrip />
        <About />
        <Courses />
        <WhyUs />
        <Process />
        <Results />
        <Testimonials />
        <Gallery />
        <LeadForm />
        <Faq />
        <Branches />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCTABar />
    </>
  );
}
