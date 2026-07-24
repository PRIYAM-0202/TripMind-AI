import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TrustedBy from "@/components/trusted/TrustedBy";
import Features from "@/components/features/Features";
import DashboardPreview from "@/components/dashboard-preview/DashboardPreview";
import HowItWorks from "@/components/how-it-works/HowItWorks";
import FinalCTA from "@/components/cta/FinalCTA";
import AIDemo from "@/components/ai-demo/AIDemo";
import Testimonials from "@/components/testimonials/Testimonials";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";




const LandingPage = () => {
  return (
    <main className="overflow-x-hidden bg-[#09090f] text-white">

      <Navbar />

      <Hero />

      <TrustedBy />

      <HowItWorks />

      <DashboardPreview />

      <AIDemo />

      <Features />

      <FinalCTA />

      <Testimonials />

      <CTA />

      <Footer />

      

    </main>
  );
};


export default LandingPage;
