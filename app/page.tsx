import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { HowItWorks } from "@/components/HowItWorks";
import { Differentiators } from "@/components/Differentiators";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScrollRail } from "@/components/ScrollRail";

export default function Home() {
  return (
    <>
      {/* Pular para o conteúdo — acessibilidade por teclado */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ardosia focus:px-4 focus:py-2 focus:text-nevoa"
      >
        Pular para o conteúdo
      </a>

      <Header />
      <ScrollRail />

      <main id="conteudo">
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <HowItWorks />
        <Differentiators />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
