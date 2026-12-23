import Link from "next/link";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="site-name" href="/">Bhavya Bhatt</Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/#education">Education</Link>
          <Link href="/#publications">Publications</Link>
          <Link href="/#research">Research</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
          <a href={site.resumeUrl} download aria-label="Download Resume">Resume</a>
          <a href={site.academicCvUrl} download aria-label="Download Academic CV">Academic CV</a>
        </nav>
      </div>
    </header>
  );
}
