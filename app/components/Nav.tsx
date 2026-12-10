import { links, site } from "../content";

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-100/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="font-semibold tracking-tight">
          {site.name}
        </a>
        <ul className="flex gap-4 text-sm text-zinc-600 sm:gap-6 dark:text-zinc-300">
          <li><a className="hover:text-blue-600 dark:hover:text-blue-400" href="#projects">Projects</a></li>
          <li><a className="hover:text-blue-600 dark:hover:text-blue-400" href={links.resume}>Resume</a></li>
          <li><a className="hover:text-blue-600 dark:hover:text-blue-400" href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
