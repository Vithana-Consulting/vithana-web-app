import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import TrustedBy    from "@/components/TrustedBy";
import Stats        from "@/components/Stats";
import Services     from "@/components/Services";
import WhyUs        from "@/components/WhyUs";
import Industries   from "@/components/Industries";
import Team         from "@/components/Team";
import Journey      from "@/components/Journey";
import Testimonials from "@/components/Testimonials";
import Pricing      from "@/components/Pricing";
import HowItWorks   from "@/components/HowItWorks";
import FAQ          from "@/components/FAQ";
import CTABanner    from "@/components/CTABanner";
import Contact      from "@/components/Contact";
import Footer       from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#050d1a]">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Stats />
      <Services />
      <WhyUs />
      <Industries />
      <Team />
      <Journey />
      <Testimonials />
      <Pricing />
      <HowItWorks />
      <FAQ />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
