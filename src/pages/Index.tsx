import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Flavors from "@/components/sections/Flavors";
import Story from "@/components/sections/Story";
import Process from "@/components/sections/Process";
import Press from "@/components/sections/Press";
import Visit from "@/components/sections/Visit";
import Footer from "@/components/sections/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Marquee />
      <Flavors />
      <Story />
      <Process />
      <Press />
      <Visit />
      <Footer />
    </main>
  );
};

export default Index;
