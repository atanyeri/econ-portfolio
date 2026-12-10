import { skills } from "../content";
import { Tile, TileHeading } from "./Tile";

export function Skills() {
  return (
    <Tile label="Skills" className="md:col-span-4">
      <TileHeading>Skills</TileHeading>
      <dl className="grid gap-5 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="mb-2 font-semibold">{s.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-full border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-700">{i}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}
