import { useEffect } from "react";
import AboutHero from "../components/sections/about/AboutHero";
import WhoWeAre from "../components/sections/about/WhoWeAre";
import VisionMission from "../components/sections/about/VisionMission";
import OurValues from "../components/sections/about/OurValues";
import WhyNexora from "../components/sections/about/WhyNexora";
import FinalCta from "../components/sections/about/FinalCta";

export default function About() {
  useEffect(() => {
    document.title = "About Us — Nexora | Learn Beyond Limits";
  }, []);

  return (
    <div className="font-sans text-[#102A56]">
      <AboutHero />
      <WhoWeAre />
      <VisionMission />
      <OurValues />
      <WhyNexora />
      <FinalCta />
    </div>
  );
}