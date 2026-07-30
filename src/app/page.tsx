import Hero from "../components/Hero";
import StatsStrip from "../components/StatsStrip";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Timeline from "../components/Timeline";
import Certificates from "../components/Certificates";
import Resume from "../components/Resume";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="relative flex flex-col w-full overflow-hidden">
      <section id="home"><Hero /></section>
      <StatsStrip />
      <section id="about" className="py-12 md:py-20"><About /></section>
      <section id="skills" className="py-12 md:py-20"><Skills /></section>
      <section id="projects" className="py-12 md:py-20"><Projects /></section>
      <section id="experience" className="py-12 md:py-20"><Timeline /></section>
      <section id="certificates" className="py-12 md:py-20"><Certificates /></section>
      <section id="resume" className="py-12 md:py-20"><Resume /></section>
      <section id="contact" className="py-12 md:py-20"><Contact /></section>
    </div>
  );
}