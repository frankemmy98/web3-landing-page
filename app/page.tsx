import Hero from "@/components/Hero";
import About from "@/components/About";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import Team from "@/components/Team";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="bg-[#050816] text-white">
      <Navbar />

      <Hero />
      <About />
      <Tokenomics />
      <Roadmap />
      <Team />
      <Footer />
    </main>
  );
}
