import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Services from "../components/Services";
import Features from "../components/Features";
import About from "../components/About";
import Team from "../components/Team";
import Booking from "../components/Booking";
import Reviews from "../components/Reviews";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

export default function Home() {
  return (
    <>
      <main>
        <Nav />
        <Hero />
        <Stats />
        <Services />
        <Features />
        <About />
        <Team />
        <Booking />
        <Reviews />
        <FAQ />
        <CTA />
        <Footer />
      </main>
      <ChatWidget />
    </>
  );
}
