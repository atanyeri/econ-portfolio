import { experience } from "../content";
import { Tile, TileHeading } from "./Tile";

export function Experience() {
  return (
    <Tile label="Experience" className="md:col-span-3">
      <TileHeading>Experience</TileHeading>
      {experience.map((job) => (
        <div key={job.company}>
          <h3 className="text-lg font-bold">{job.company}</h3>
          <p className="text-zinc-600 dark:text-zinc-400">{job.role} · {job.dates}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            {job.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </div>
      ))}
    </Tile>
  );
}
