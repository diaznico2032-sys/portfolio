import fs from "node:fs";
import path from "node:path";
import { site } from "@/lib/content";

/** Resolved at build time: the resume links only to a file that actually exists in /public. */
export function getResumeHref() {
  return fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;
}
