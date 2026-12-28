import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import WorkTeaser from "@/components/WorkTeaser";
import IllustratorTool from "@/components/IllustratorTool";
import Credentials from "@/components/Credentials";
import SealCTA from "@/components/SealCTA";
import Contact from "@/components/Contact";

// Recruiter order: who, what was done and where, what they can do, proof,
// tooling, papers. Then the door to the studio and the contact details.
export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <WorkTeaser />
      <IllustratorTool />
      <Credentials />
      <SealCTA />
      <Contact />
    </>
  );
}
