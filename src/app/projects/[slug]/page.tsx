import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/projects/case-study-layout";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.caseStudy.overview,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      type: "article",
    },
  };
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.caseStudy.overview,
    codeRepository: project.githubUrl,
    programmingLanguage: [...project.stack],
    author: {
      "@type": "Person",
      name: "Atharva Pawar",
    },
    ...(project.liveUrl ? { url: project.liveUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyLayout
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}

function CaseStudyFallback() {
  return (
    <main className="container-page flex-1 pt-32 pb-20">
      <div className="h-10 w-44 rounded-full bg-surface-subtle" />
      <div className="mt-8 h-12 w-72 rounded-xl bg-surface-subtle" />
      <div className="mt-4 h-6 w-full max-w-xl rounded-lg bg-surface-subtle" />
    </main>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent params={params} />
    </React.Suspense>
  );
}
