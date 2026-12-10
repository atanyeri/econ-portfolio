import { projects } from "../content";
import { Tile, TileHeading } from "./Tile";

export function Projects() {
  return (
    <Tile id="projects" label="Projects" className="md:col-span-6">
      <TileHeading>Projects</TileHeading>
      <div className="grid gap-6">
        {projects.map((p) => (
          <article key={p.title} className="rounded-2xl bg-zinc-50 p-5 sm:p-6 dark:bg-zinc-800/50">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">{p.label}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Question</dt>
                <dd className="mt-1 leading-relaxed">{p.question}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">What I did</dt>
                <dd className="mt-1 leading-relaxed">{p.did}</dd>
              </div>
              <div className="rounded-xl border-l-4 border-blue-600 bg-white p-4 md:col-span-2 dark:bg-zinc-900">
                <dt className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Result</dt>
                <dd className="mt-1 font-medium leading-relaxed">{p.result}</dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Why it matters</dt>
                <dd className="mt-1 leading-relaxed">{p.why}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2" aria-label="Tools">
                {p.tools.map((t) => (
                  <li key={t} className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 dark:bg-blue-950 dark:text-blue-300">{t}</li>
                ))}
              </ul>
              <a href={p.link.href} className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400">
                {p.link.text} →
              </a>
            </div>
          </article>
        ))}
      </div>
    </Tile>
  );
}
