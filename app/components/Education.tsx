import { education } from "../content";
import { Tile, TileHeading } from "./Tile";

export function Education() {
  return (
    <Tile label="Education" className="md:col-span-3">
      <TileHeading>Education</TileHeading>
      <ul className="space-y-4">
        {education.map((e) => (
          <li key={e.title}>
            <p className="font-semibold">{e.title}</p>
            <p className="text-zinc-600 dark:text-zinc-400">{e.detail}</p>
          </li>
        ))}
      </ul>
    </Tile>
  );
}
