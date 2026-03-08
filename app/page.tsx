import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Employment from "./components/Employment";
import Projects from "./components/Projects";
import Volunteering from "./components/Volunteering";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Employment />
        <Projects />
        <Volunteering />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
