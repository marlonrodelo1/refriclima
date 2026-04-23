import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesIntro } from "@/components/ServicesIntro";
import { Testimonials } from "@/components/Testimonials";
import { WelcomeBanner } from "@/components/WelcomeBanner";
import { Features } from "@/components/Features";
import { ServicesGallery } from "@/components/ServicesGallery";
import { BlogSection } from "@/components/BlogSection";
import { Footer, CopyrightBar } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesIntro />
        <Testimonials />
        <WelcomeBanner />
        <Features />
        <ServicesGallery />
        <BlogSection />
        <Footer />
        <CopyrightBar />
      </main>
      <FloatingWidgets />
    </>
  );
}
