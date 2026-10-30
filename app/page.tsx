import Link from "next/link";
import Image from "next/image";
import { otherExperience, projects, site } from "@/data/site";

const researchSlugs = ["eeg-privacy-research", "graph-optimization"];
const research = researchSlugs.map((slug) => projects.find((p) => p.slug === slug)!);
const applied = projects.filter((p) => !researchSlugs.includes(p.slug));

export default function Home() {
  return (
    <main className="container">
      <section className="intro" id="about">
        <div className="intro-grid">
          <div className="intro-copy">
            <p className="intro-label">About</p>
            <h1>Bhavya Bhatt</h1>
            <p className="intro-subtitle">Honours B.Sc. double degree in Computer Science and Physics</p>
            <p className="intro-affiliation">Mathematics minor · Lakehead University</p>
            <p className="intro-description">
              I am an undergraduate student and researcher working on machine learning evaluation,
              mathematical optimization, and software development. I enjoy projects that combine
              careful experimentation with practical engineering, from EEG analysis to aerospace
              and computer vision applications.
            </p>
            <div className="intro-links" aria-label="Contact and resume">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`mailto:${site.email}`}>Email</a>
            </div>
          </div>
          <figure className="portrait">
            <Image
              src="/profile.jpg"
              width={534}
              height={1156}
              alt="Portrait of Bhavya Bhatt"
              sizes="(max-width: 640px) 152px, 222px"
              priority
            />
          </figure>
        </div>
      </section>

      <section className="content-section education-section" id="education">
        <header className="section-heading">
          <h2>Education</h2>
        </header>
        <div className="education-row">
          <div className="entry-aside"><span>2024 – Present</span></div>
          <div>
            <h3>Lakehead University</h3>
            <p>Honours Bachelor of Science, double degree in Computer Science and Physics; minor in Mathematics.</p>
            <p className="education-detail">Selected coursework: Quantum Information &amp; Quantum Computing, Advanced Topics in Algorithms, and Big Data.</p>
          </div>
        </div>
        <div className="education-row education-previous">
          <div className="entry-aside"><span>2022 – 2024</span></div>
          <div>
            <h3>University of Toronto</h3>
            <p>Coursework in Astronomy &amp; Astrophysics.</p>
          </div>
        </div>
      </section>

      <section className="content-section" id="research">
        <header className="section-heading">
          <h2>Research</h2>
          <p>Undergraduate research at Lakehead University.</p>
        </header>
        <div className="entries">
          {research.map((project) => (
            <article className="entry" key={project.slug}>
              <div className="entry-aside"><span>{project.period}</span><span>Lakehead University</span></div>
              <div className="entry-main">
                <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
                <p className="entry-context">{project.eyebrow}</p>
                <p>{project.description}</p>
                <p className="entry-contribution"><strong>My work:</strong> {project.contributions[0]}</p>
                <Link className="entry-link" href={`/work/${project.slug}`}>Read research details <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="projects">
        <header className="section-heading">
          <h2>Projects</h2>
          <p>Selected software, machine learning and engineering projects.</p>
        </header>
        <div className="entries">
          {applied.map((project) => (
            <article className="entry" key={project.slug}>
              <div className="entry-aside"><span>{project.period}</span><span>{project.category}</span></div>
              <div className="entry-main">
                <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
                <p className="entry-context">{project.eyebrow}</p>
                <p>{project.description}</p>
                <p className="entry-contribution"><strong>My work:</strong> {project.contributions[0]}</p>
                <Link className="entry-link" href={`/work/${project.slug}`}>Project details <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="experience">
        <header className="section-heading">
          <h2>Additional experience</h2>
          <p>Other academic and engineering work.</p>
        </header>
        <div className="entries compact-entries">
          {otherExperience.map((item) => (
            <article className="entry" key={item.organization + item.role}>
              <div className="entry-aside"><span>{item.date}</span></div>
              <div className="entry-main">
                <h3>{item.role}</h3>
                <p className="entry-context">{item.organization}</p>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <header className="section-heading"><h2>Technical skills</h2></header>
        <dl className="skills-list">
          <div><dt>Programming</dt><dd>Python, C/C++, Java, JavaScript; TypeScript in project work</dd></div>
          <div><dt>Machine learning</dt><dd>PyTorch, deep learning, EEG analysis, computer vision, RAG, graph neural networks, model evaluation</dd></div>
          <div><dt>Research &amp; tools</dt><dd>Experimental design, optimization, Git, Linux, Streamlit, Flask, WebAssembly, Arduino, Raspberry Pi</dd></div>
        </dl>
      </section>

      <section className="content-section contact-section" id="contact">
        <header className="section-heading"><h2>Contact</h2></header>
        <p>I am interested in internship opportunities in software engineering, machine learning and applied research.</p>
        <p>Feel free to email me at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </main>
  );
}
