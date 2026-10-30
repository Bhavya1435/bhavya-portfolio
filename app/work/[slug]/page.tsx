import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.description } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <main className="container detail-page">
      <Link className="back-link" href="/#projects">← All projects</Link>
      <header className="detail-header">
        <p className="detail-type">{project.category} · {project.period}</p>
        <h1>{project.title}</h1>
        <p className="detail-lead">{project.description}</p>
      </header>
      <div className="detail-meta"><span>Project context</span><strong>{project.eyebrow}</strong></div>
      <article className="detail-content">
        <section><h2>Overview</h2><p>{project.overview}</p></section>
        <section><h2>The problem</h2><p>{project.problem}</p></section>
        <section><h2>My contributions</h2>
          <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section><h2>Outcome</h2><p>{project.outcome}</p></section>
        <section><h2>Technologies &amp; methods</h2><p>{project.stack.join(" · ")}</p></section>
        {project.proof && <p><a href={project.proof.href} target="_blank" rel="noopener noreferrer">{project.proof.label} ↗</a></p>}
      </article>
      <aside className="more-work">
        <h2>Other work</h2>
        <ul>{others.map((item) => <li key={item.slug}><Link href={`/work/${item.slug}`}>{item.title} <span aria-hidden="true">→</span></Link></li>)}</ul>
      </aside>
    </main>
  );
}
