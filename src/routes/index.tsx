import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";
import { WhyUs } from "@/components/WhyUs";
import { Packages } from "@/components/Packages";

import { PostSlider } from "@/components/PostSlider";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Brands Expansion Co. — Digital Agency for Restaurants & Local Businesses" },
      {
        name: "description",
        content:
          "Brands Expansion Co. helps restaurants, cafés and local brands grow online through content, social media, paid ads, websites and creative digital strategies.",
      },
      { property: "og:title", content: "Brands Expansion Co. — Digital Agency for Local Brands" },
      {
        property: "og:description",
        content:
          "Content, reels, ads, websites and branding for restaurants and local businesses. Take your physical brand into the digital world.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Leadership />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <PostSlider />
        <WhyUs />
        <Packages />

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
