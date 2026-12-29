import { projectBySlug, projects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project by Nicolas Diaz";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug) ?? projects[0];
  // The card text runs two sentences; the preview image has room for the first.
  const firstSentence = p.line.split(/(?<=\.)\s+(?=[A-Z])/)[0];
  return ogImage({ kicker: p.kicker, title: p.title, line: firstSentence, edge: p.edge });
}
