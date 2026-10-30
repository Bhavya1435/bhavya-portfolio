import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>Bhavya Bhatt · Lakehead University</span>
        <div><a href={`mailto:${site.email}`}>Email</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
      </div>
    </footer>
  );
}
