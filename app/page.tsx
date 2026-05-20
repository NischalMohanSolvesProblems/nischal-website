import Hero from "@/components/sections/Hero";
import JourneyScene from "@/components/scrollytelling/JourneyScene";
import WorkScene from "@/components/scrollytelling/WorkScene";
import Education from "@/components/sections/Education";
import WhatImBuilding from "@/components/sections/WhatImBuilding";
import BeyondScene from "@/components/scrollytelling/BeyondScene";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <JourneyScene />
      <WorkScene />
      <Education />
      <WhatImBuilding />
      <BeyondScene />
      <Contact />
    </main>
  );
}
