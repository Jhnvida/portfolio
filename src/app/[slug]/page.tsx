import { BackToProjectsLink } from "@/components/projects/back-to-projects";
import { ProjectMediaPreview } from "@/components/projects/project-media-preview";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { getNextProject, getProjectBySlug, PROJECTS } from "@/data/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return PROJECTS.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {
            title: "Projeto não encontrado",
        };
    }

    return {
        title: project.title,
        description: `${project.title} - ${project.summary}`,
    };
}

async function ProjectContent({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const nextProject = getNextProject(slug);

    const metadataRows = [
        { label: "Contexto", value: project.context },
        { label: "Ano", value: project.year },
        { label: "Papel", value: project.role },
        { label: "Status", value: project.status },
        { label: "Tecnologias", value: project.stack.join(", ") },
    ];

    return (
        <article className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-14 xl:gap-x-20">
                <div className="lg:col-span-5 xl:col-span-4">
                    <aside className="lg:sticky lg:top-24 space-y-8">
                        <BackToProjectsLink />

                        <div className="space-y-4">
                            <AnimatedHeading className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950 leading-[1.2]">
                                {project.title}
                            </AnimatedHeading>

                            <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-700">
                                {project.summary}
                            </p>
                        </div>

                        <dl className="border-t border-neutral-200/80 divide-y divide-neutral-200/80 font-sans text-xs sm:text-sm">
                            {metadataRows.map((row) => (
                                <div key={row.label} className="py-3 grid grid-cols-12 gap-3">
                                    <dt className="col-span-4 text-neutral-500">{row.label}</dt>
                                    <dd className="col-span-8 text-neutral-950">{row.value}</dd>
                                </div>
                            ))}
                        </dl>

                        {(project.liveUrl || project.githubUrl) && (
                            <div className="flex flex-col space-y-2.5 font-sans text-xs sm:text-sm">
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1.5 font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950 w-fit"
                                        aria-label={`Acessar site de ${project.title}`}
                                    >
                                        <span>Acessar site ao vivo</span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5 shrink-0 text-neutral-600 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950"
                                        />
                                    </a>
                                )}

                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1.5 font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950 w-fit"
                                        aria-label={`Ver repositório do projeto ${project.title} no GitHub`}
                                    >
                                        <span>Acessar repositório no GitHub</span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5 shrink-0 text-neutral-600 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950"
                                        />
                                    </a>
                                )}
                            </div>
                        )}
                    </aside>
                </div>

                <div className="lg:col-span-7 xl:col-span-8 space-y-12 sm:space-y-16">
                    <ProjectMediaPreview
                        imageSrc={project.imageSrc}
                        title={project.title}
                        aspectRatio={project.aspectRatio}
                        slug={project.slug}
                    />

                    <div className="space-y-12 sm:space-y-14 max-w-3xl">
                        <section className="space-y-3">
                            <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-neutral-950">
                                Visão Geral
                            </h2>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-700">
                                {project.sections.overview}
                            </p>
                        </section>

                        {project.highlights.length > 0 && (
                            <section className="space-y-4">
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-neutral-950">
                                    O que foi construído
                                </h2>
                                <ul className="border-t border-neutral-200/80 divide-y divide-neutral-200/80 font-sans text-sm sm:text-base leading-relaxed text-neutral-700">
                                    {project.highlights.map((item) => (
                                        <li key={item} className="py-3.5">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        <section className="space-y-3">
                            <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-neutral-950">
                                Soluções
                            </h2>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-700">
                                {project.sections.solutions}
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-neutral-950">
                                Resultados
                            </h2>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-700">
                                {project.sections.results}
                            </p>
                        </section>
                    </div>
                </div>
            </div>

            <footer className="mt-16 sm:mt-24 pt-8 border-t border-neutral-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <BackToProjectsLink />

                {nextProject && (
                    <Link
                        href={`/${nextProject.slug}`}
                        prefetch={true}
                        className="group inline-flex items-center gap-3 text-left sm:text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                        aria-label={`Próximo projeto: ${nextProject.title}`}
                    >
                        <span className="flex flex-col">
                            <span className="font-sans text-xs text-neutral-500">Próximo projeto</span>
                            <span className="font-heading text-base sm:text-lg font-medium text-neutral-950 group-hover:text-neutral-600 transition-colors duration-200">
                                {nextProject.title}
                            </span>
                        </span>
                        <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-neutral-950"
                        />
                    </Link>
                )}
            </footer>
        </article>
    );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
    return (
        <div className="w-full max-w-360 mx-auto px-6 md:px-10 lg:px-12 xl:px-16 pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28">
            <Suspense
                fallback={
                    <div aria-hidden="true" className="w-full space-y-4">
                        <div className="h-4 w-48 bg-neutral-100" />
                        <div className="h-8 w-2/3 bg-neutral-100" />
                        <div className="h-64 sm:h-96 w-full bg-neutral-100" />
                    </div>
                }
            >
                <ProjectContent params={params} />
            </Suspense>
        </div>
    );
}
