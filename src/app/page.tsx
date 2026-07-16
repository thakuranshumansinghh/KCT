import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Verification from "@/components/sections/Verification";
import TrainingPrograms from "@/components/sections/TrainingPrograms";
import Products from "@/components/sections/Products";
import Impact from "@/components/sections/Impact";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-offwhite selection:bg-brand-orange/20 selection:text-brand-orange">
        <Hero />
        <Verification />
        <About />
        <TrainingPrograms />
        <Products />
        <Impact />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
