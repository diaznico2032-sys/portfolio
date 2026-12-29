import { hero, site } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Nicolas Diaz: Marketing and Economics, James Madison University";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "Marketing & Economics · James Madison University", title: site.name, line: hero.line });
}
