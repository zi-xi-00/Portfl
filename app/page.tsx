import { getContent } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Competencies from "@/components/Competencies";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  const content = getContent();

  return (
    <>
      <Navbar />
      <main>
        <Hero data={content.hero} />
        <About data={content.about} />
        <Competencies data={content.competencies} />
        <Experience data={content.experience} />
        <Skills data={content.skills} />
        <Projects data={content.projects} />
        <Education data={content.education} />
        <Contact data={content.contact} />
      </main>
      <Footer />
    </>
  );
}
