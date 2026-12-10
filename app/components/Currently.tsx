import { site } from "../content";
import { Tile } from "./Tile";

export function Currently() {
  return (
    <Tile label="Currently" className="bg-blue-600! text-white md:col-span-2 dark:border-blue-500!">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100">Currently</h2>
      <p className="text-lg font-semibold leading-snug">{site.currently.looking}</p>
      <p className="mt-3 text-blue-50">{site.currently.details}</p>
      <p className="mt-6 border-t border-blue-400 pt-4 text-sm text-blue-100">{site.currently.graduation}</p>
    </Tile>
  );
}

