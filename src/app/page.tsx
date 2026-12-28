import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Expertise } from "@/sections/expertise";
import { Experience } from "@/sections/experience";
import { AdditionalExperience } from "@/sections/additional-experience";
import { Work } from "@/sections/work";
import { AiTechnology } from "@/sections/ai-technology";
import { Credentials } from "@/sections/credentials";
import { Notes } from "@/sections/notes";
import { ResumeCta } from "@/sections/resume-cta";
import { Contact } from "@/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <AdditionalExperience />
      <Work />
      <AiTechnology />
      <Credentials />
      <Notes />
      <ResumeCta />
      <Contact />
    </>
  );
}
