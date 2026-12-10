import { site } from "./content";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Currently } from "./components/Currently";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="fade-in mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:px-6 md:grid-cols-6 md:gap-5 md:py-12">
        <Hero />
        <Currently />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
      <footer className="mx-auto w-full max-w-6xl px-4 pb-10 text-sm text-zinc-500 sm:px-6 dark:text-zinc-400">
        © {site.year} {site.name}
      </footer>
    </>
  );
}
