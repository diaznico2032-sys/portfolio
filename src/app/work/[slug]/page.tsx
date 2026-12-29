import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectShell from "@/components/work/ProjectShell";
import BeamPage from "@/components/work/pages/BeamPage";
import DisPage from "@/components/work/pages/DisPage";
import NarrateIqPage from "@/components/work/pages/NarrateIqPage";
import OnRunningPage from "@/components/work/pages/OnRunningPage";
import ScrapsPage from "@/components/work/pages/ScrapsPage";
import WorldCupPage from "@/components/work/pages/WorldCupPage";
import { projectBySlug, projects, type Slug } from "@/lib/content";

// Only the six project pages exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} | Nicolas Diaz`, description: p.description, type: "article" },
  };
}

const BODIES: Record<Slug, () => React.ReactNode> = {
  "on-running": OnRunningPage,
  scraps: ScrapsPage,
  narrateiq: NarrateIqPage,
  "signing-brand-impact": BeamPage,
  "world-cup": WorldCupPage,
  dis: DisPage,
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  const Body = BODIES[project.slug];
  return (
    <ProjectShell project={project} dark={project.slug === "on-running"}>
      <Body />
    </ProjectShell>
  );
}
