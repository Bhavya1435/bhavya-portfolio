import Link from "next/link";
import Image from "next/image";
import { otherExperience, projects, publications, quantumVolunteerResearch, site } from "@/data/site";

const research = projects.filter((project) => project.category === "Research");
const applied = projects.filter((project) => project.category !== "Research");
const firstAuthorCount = publications.filter((paper) => paper.authorPosition === 1).length;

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
              I am an undergraduate researcher interested in privacy-preserving and trustworthy
              machine learning, adversarial robustness, neural-signal representation learning,
              empirical ML evaluation, and mathematical and combinatorial optimization.
            </p>
            <div className="intro-links" aria-label="Downloads and contact">
              <a href={site.resumeUrl} download>Download Resume</a>
              <a href={site.academicCvUrl} download>Download Academic CV</a>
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
        <p className="intro-announcement">
          <strong>IntelliSys 2027.</strong> My first-author paper on representation, architecture,
          and task effects in differentially private EEG learning was accepted for oral presentation
          and publication in Amsterdam. <Link href="#intellisys-2027">Publication details</Link>
        </p>
      </section>

      <section className="content-section education-section" id="education">
        <header className="section-heading">
          <h2>Education</h2>
        </header>
        <div className="education-row">
          <div className="entry-aside"><span>Sep 2024 – May 2027 (expected)</span></div>
          <div>
            <h3>Lakehead University</h3>
            <p>Honours Bachelor of Science, double degree in Computer Science and Physics; minor in Mathematics.</p>
            <p className="education-detail">Major average of 85.4%. Selected coursework includes graduate-level Advanced Topics in Algorithms (97%), Quantum Information &amp; Quantum Computing (99%), Big Data (93%), and Partial Differential Equations I (90%).</p>
          </div>
        </div>
        <div className="education-row education-previous">
          <div className="entry-aside"><span>Sep 2022 – Sep 2024</span></div>
          <div>
            <h3>University of Toronto</h3>
            <p>Coursework in Astronomy &amp; Astrophysics.</p>
          </div>
        </div>
      </section>

      <section className="content-section" id="publications">
        <header className="section-heading">
          <h2>Publications</h2>
          <p>{publications.length} accepted conference papers, including {firstAuthorCount} first-author papers.</p>
        </header>
        <div className="entries">
          {publications.map((paper, index) => (
            <article className={`entry${index === 0 ? " featured-publication" : ""}`} id={paper.id} key={paper.id}>
              <div className="entry-aside">
                <span>{paper.authorPosition === 1 ? "First author" : "Second author"}</span>
              </div>
              <div className="entry-main">
                <h3>{paper.title}</h3>
                <p className="entry-context">{paper.authors}</p>
                <p>{paper.conference}{paper.location && ` · ${paper.location}`}</p>
                <p className="entry-contribution"><strong>{paper.status}</strong></p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="research">
        <header className="section-heading">
          <h2>Research experience</h2>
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
          <article className="entry" id="quantum-volunteer-research">
            <div className="entry-aside"><span>{quantumVolunteerResearch.period}</span><span>{quantumVolunteerResearch.organization}</span></div>
            <div className="entry-main">
              <h3>{quantumVolunteerResearch.role}</h3>
              <p className="entry-context">Supervisor: {quantumVolunteerResearch.supervisor}</p>
              <ul className="entry-activities">
                {quantumVolunteerResearch.activities.map((activity) => <li key={activity}>{activity}</li>)}
              </ul>
            </div>
          </article>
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
          <div><dt>Programming</dt><dd>Python, C/C++, Java, JavaScript, TypeScript</dd></div>
          <div><dt>ML &amp; scientific computing</dt><dd>PyTorch, scikit-learn, Opacus, MNE-Python, NumPy, SciPy, pandas, Matplotlib, CNNs, computer vision, RAG, graph neural networks</dd></div>
          <div><dt>Methods</dt><dd>Differential privacy, adversarial ML, EEG signal analysis, participant-disjoint evaluation, experimental design, integer linear programming, numerical ODE integration, convergence testing</dd></div>
          <div><dt>Tools</dt><dd>Git, Linux, Streamlit, Flask, WebAssembly, Graphviz, Arduino, Raspberry Pi, LaTeX</dd></div>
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
