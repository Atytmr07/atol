import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Solutions from "@/components/Solutions";
import WhoWeAre from "@/components/WhoWeAre";
import Process from "@/components/Process";
import References from "@/components/References";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <Solutions />
      <WhoWeAre />
      <Process />
      <References />
      <Contact />
    </main>
  );
}
