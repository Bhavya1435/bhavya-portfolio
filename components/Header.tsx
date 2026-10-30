import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="site-name" href="/">Bhavya Bhatt</Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/#education">Education</Link>
          <Link href="/#research">Research</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  );
}
