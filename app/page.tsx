import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Trailer from "@/components/Trailer";
import BetaSignup from "@/components/BetaSignup";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Projects />
        <Trailer />
        <BetaSignup />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
