import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getNextProject,
  getProjectBySlug,
  portfolio,
} from "@/data/portfolio";
import { CaseStudyView } from "@/components/case-study-view";

export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: `${project.subtitle} — ${project.summary}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
