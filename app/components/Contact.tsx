import { links } from "../content";
import { Tile, TileHeading } from "./Tile";

const item = "flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 font-medium hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:hover:border-blue-400 dark:hover:text-blue-400";

export function Contact() {
  return (
    <Tile id="contact" label="Contact" className="md:col-span-2">
      <TileHeading>Contact</TileHeading>
      <ul className="space-y-3">
        <li><a className={item} href={`mailto:${links.email}`}><span className="break-all">{links.email}</span><span aria-hidden>→</span></a></li>
        <li><a className={item} href={links.linkedin}>LinkedIn<span aria-hidden>→</span></a></li>
        <li><a className={item} href={links.github}>GitHub<span aria-hidden>→</span></a></li>
        <li><a className={item} href={links.resume}>Resume (PDF)<span aria-hidden>→</span></a></li>
      </ul>
    </Tile>
  );
}
