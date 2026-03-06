import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PressLogos from "@/components/PressLogos";
import DarkCardSection from "@/components/DarkCardSection";
import CardShowcase from "@/components/CardShowcase";
import Cashback from "@/components/Cashback";
import Compare from "@/components/Compare";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ overflowX: "hidden", width: "100%", maxWidth: "100%" }}>
      <Navbar />
      <Hero />
      <Features />
      <PressLogos />
      <DarkCardSection />
      <CardShowcase />
      <Cashback />
      <Compare />
      <CtaBanner />
      <Footer />
    </main>
  );
}
