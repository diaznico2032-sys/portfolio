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
  return ogImage({ kicker: p.kicker, title: p.title, line: p.line, edge: p.edge });
}
