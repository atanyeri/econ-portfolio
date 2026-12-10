import { links, site } from "../content";
import { Tile } from "./Tile";

export function Hero() {
  return (
    <Tile label="About" className="md:col-span-4">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{site.name}</h1>
      <p className="mt-3 text-lg font-medium text-blue-600 dark:text-blue-400">{site.title}</p>
      <p className="mt-5 max-w-2xl leading-relaxed text-zinc-700 dark:text-zinc-300">{site.bio}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
          Projects
        </a>
        <a href={links.resume} className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:hover:border-blue-400 dark:hover:text-blue-400">
          Resume
        </a>
        <a href="#contact" className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:hover:border-blue-400 dark:hover:text-blue-400">
          Contact
        </a>
      </div>
    </Tile>
  );
}
